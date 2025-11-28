import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Download,
  Filter,
  ArrowUpDown,
  Calendar,
  CreditCard,
} from "lucide-react-native";
import * as React from "react";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

// Define transaction types
type Transaction = {
  id: string;
  date: string;
  amount: number;
  status: "Completed" | "Pending" | "Failed" | "Refunded";
  paymentMode: "Online" | "COD" | "Refund";
  receiptUrl?: string;
  items?: number;
};

export default function Transactions() {
  const router = useRouter();
  const { user } = useAuth();
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = React.useState<Transaction[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const [filter, setFilter] = React.useState<"All" | "Online" | "COD" | "Refund">("All");
  const [sortBy, setSortBy] = React.useState<"date" | "amount">("date");
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("desc");
  const [loading, setLoading] = React.useState(true);
  const [showExportOptions, setShowExportOptions] = React.useState(false);
  const [startDate, setStartDate] = React.useState<string>("");
  const [endDate, setEndDate] = React.useState<string>("");
  const [showDateFilter, setShowDateFilter] = React.useState(false);

  // Fetch transactions from backend
  const fetchTransactions = React.useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      
      // Build query parameters
      let url = `${API_URL}/transaction/user/${user._id}`;
      const params = new URLSearchParams();
      
      if (startDate && endDate) {
        params.append('startDate', startDate);
        params.append('endDate', endDate);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await axios.get(url);
      setTransactions(response.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      Alert.alert("Error", "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  }, [user, startDate, endDate]);

  // Filter and sort transactions
  React.useEffect(() => {
    let result = [...transactions];
    
    // Apply payment mode filter
    if (filter !== "All") {
      result = result.filter(transaction => transaction.paymentMode === filter);
    }
    
    // Apply date filter
    if (startDate && endDate) {
      const start = new Date(startDate).getTime();
      const end = new Date(endDate).getTime();
      result = result.filter(transaction => {
        const transactionDate = new Date(transaction.date).getTime();
        return transactionDate >= start && transactionDate <= end;
      });
    }
    
    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === "date") {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      } else {
        return sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount;
      }
    });
    
    setFilteredTransactions(result);
  }, [transactions, filter, sortBy, sortOrder, startDate, endDate]);

  // Fetch transactions on mount and when user changes
  React.useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchTransactions().then(() => setRefreshing(false));
  }, [fetchTransactions]);

  const handleDownloadReceipt = (transactionId: string) => {
    Alert.alert(
      "Download Receipt",
      "In a real app, this would download the receipt for transaction " + transactionId,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Download", onPress: () => console.log("Downloading receipt...") }
      ]
    );
  };

  const handleExportData = async (format: "pdf" | "csv") => {
    if (!user) return;
    
    try {
      // Build export URL with filters
      let url = `${API_URL}/transaction/export/${format}/${user._id}`;
      const params = new URLSearchParams();
      
      if (startDate && endDate) {
        params.append('startDate', startDate);
        params.append('endDate', endDate);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      // In a real app, you would open this URL to download the file
      // For web, we can use window.open
      // For mobile, you would use a library like react-native-view-pdf or expo-file-system
      if (typeof window !== 'undefined') {
        window.open(url, '_blank');
      } else {
        // For mobile, show a message with the URL
        Alert.alert(
          "Export Data",
          `Your ${format.toUpperCase()} file is ready. In a mobile app, this would automatically download.`,
          [{ text: "OK" }]
        );
      }
      console.log("Export URL:", url);
    } catch (error) {
      console.error("Error exporting data:", error);
      Alert.alert("Error", "Failed to export data");
    }
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const getStatusColor = (status: Transaction["status"]) => {
    switch (status) {
      case "Completed": return "#4CAF50";
      case "Pending": return "#FFC107";
      case "Failed": return "#F44336";
      case "Refunded": return "#2196F3";
      default: return "#9E9E9E";
    }
  };

  const applyDateFilter = () => {
    setShowDateFilter(false);
  };

  const clearDateFilter = () => {
    setStartDate("");
    setEndDate("");
    setShowDateFilter(false);
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Transactions</Text>
        </View>
        <View style={styles.emptyState}>
          <CreditCard size={64} color="#ff3f6c" />
          <Text style={styles.emptyTitle}>
            Please login to view your transactions
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginButtonText}>LOGIN</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Transactions</Text>
        <TouchableOpacity style={styles.exportButton} onPress={() => setShowExportOptions(!showExportOptions)}>
          <Download size={20} color="#fff" />
          <Text style={styles.exportButtonText}>Export</Text>
        </TouchableOpacity>
      </View>

      {/* Export Options */}
      {showExportOptions && (
        <View style={styles.exportOptions}>
          <TouchableOpacity 
            style={styles.exportOptionButton}
            onPress={() => {
              handleExportData("pdf");
              setShowExportOptions(false);
            }}
          >
            <Text style={styles.exportOptionText}>Export as PDF</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.exportOptionButton}
            onPress={() => {
              handleExportData("csv");
              setShowExportOptions(false);
            }}
          >
            <Text style={styles.exportOptionText}>Export as CSV</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Date Filter */}
      {showDateFilter && (
        <View style={styles.dateFilterContainer}>
          <Text style={styles.filterTitle}>Filter by Date</Text>
          <View style={styles.dateInputContainer}>
            <Text style={styles.dateLabel}>From:</Text>
            <TouchableOpacity 
              style={styles.dateInput}
              onPress={() => {
                // In a real app, you would show a date picker
                Alert.alert("Date Picker", "In a real app, this would show a date picker");
              }}
            >
              <Text style={styles.dateText}>{startDate || "Select start date"}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dateInputContainer}>
            <Text style={styles.dateLabel}>To:</Text>
            <TouchableOpacity 
              style={styles.dateInput}
              onPress={() => {
                // In a real app, you would show a date picker
                Alert.alert("Date Picker", "In a real app, this would show a date picker");
              }}
            >
              <Text style={styles.dateText}>{endDate || "Select end date"}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dateFilterActions}>
            <TouchableOpacity 
              style={[styles.dateFilterButton, styles.clearButton]}
              onPress={clearDateFilter}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.dateFilterButton, styles.applyButton]}
              onPress={applyDateFilter}
            >
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Filters */}
      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <View style={styles.filterContainer}>
            <TouchableOpacity 
              style={[styles.filterButton, filter === "All" && styles.activeFilter]}
              onPress={() => setFilter("All")}
            >
              <Text style={[styles.filterText, filter === "All" && styles.activeFilterText]}>All</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, filter === "Online" && styles.activeFilter]}
              onPress={() => setFilter("Online")}
            >
              <Text style={[styles.filterText, filter === "Online" && styles.activeFilterText]}>Online</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, filter === "COD" && styles.activeFilter]}
              onPress={() => setFilter("COD")}
            >
              <Text style={[styles.filterText, filter === "COD" && styles.activeFilterText]}>COD</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, filter === "Refund" && styles.activeFilter]}
              onPress={() => setFilter("Refund")}
            >
              <Text style={[styles.filterText, filter === "Refund" && styles.activeFilterText]}>Refund</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, showDateFilter && styles.activeFilter]}
              onPress={() => setShowDateFilter(!showDateFilter)}
            >
              <Calendar size={16} color={showDateFilter ? "#fff" : "#666"} />
              <Text style={[styles.filterText, showDateFilter && styles.activeFilterText]}>Date</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        
        <View style={styles.sortContainer}>
          <TouchableOpacity style={styles.sortButton} onPress={() => setSortBy("date")}>
            <Calendar size={16} color={sortBy === "date" ? "#ff3f6c" : "#666"} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortButton} onPress={() => setSortBy("amount")}>
            <ArrowUpDown size={16} color={sortBy === "amount" ? "#ff3f6c" : "#666"} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortButton} onPress={toggleSortOrder}>
            <Filter size={16} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Transaction List */}
      <ScrollView 
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#ff3f6c" />
          </View>
        ) : filteredTransactions.length === 0 ? (
          <View style={styles.emptyState}>
            <CreditCard size={64} color="#ccc" />
            <Text style={styles.emptyText}>No transactions found</Text>
          </View>
        ) : (
          filteredTransactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionHeader}>
                <View>
                  <Text style={styles.transactionId}>#{transaction.id.substring(0, 8)}</Text>
                  <Text style={styles.transactionDate}>{new Date(transaction.date).toLocaleDateString()}</Text>
                </View>
                <View style={styles.transactionAmountContainer}>
                  <Text style={styles.transactionAmount}>₹{transaction.amount}</Text>
                  <Text style={[styles.transactionStatus, { color: getStatusColor(transaction.status) }]}>
                    {transaction.status}
                  </Text>
                </View>
              </View>
              
              <View style={styles.transactionDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Payment Mode:</Text>
                  <Text style={styles.detailValue}>{transaction.paymentMode}</Text>
                </View>
                {transaction.items && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Items:</Text>
                    <Text style={styles.detailValue}>{transaction.items}</Text>
                  </View>
                )}
              </View>
              
              <TouchableOpacity 
                style={styles.downloadButton}
                onPress={() => handleDownloadReceipt(transaction.id)}
              >
                <Download size={16} color="#ff3f6c" />
                <Text style={styles.downloadButtonText}>Download Receipt</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    paddingTop: 50,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  exportButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ff3f6c",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  exportButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 5,
  },
  exportOptions: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  exportOptionButton: {
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
  },
  exportOptionText: {
    color: "#3e3e3e",
    fontSize: 14,
    fontWeight: "500",
  },
  dateFilterContainer: {
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 10,
  },
  dateInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  dateLabel: {
    width: 50,
    fontSize: 14,
    color: "#666",
  },
  dateInput: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
  dateText: {
    fontSize: 14,
    color: "#3e3e3e",
  },
  dateFilterActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  dateFilterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  clearButton: {
    backgroundColor: "#f0f0f0",
  },
  applyButton: {
    backgroundColor: "#ff3f6c",
  },
  clearButtonText: {
    color: "#3e3e3e",
    fontWeight: "500",
  },
  applyButtonText: {
    color: "#fff",
    fontWeight: "500",
  },
  filterSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  filterScroll: {
    flex: 1,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 10,
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  activeFilter: {
    backgroundColor: "#ff3f6c",
  },
  filterText: {
    color: "#666",
    fontSize: 14,
    fontWeight: "500",
  },
  activeFilterText: {
    color: "#fff",
  },
  sortContainer: {
    flexDirection: "row",
    gap: 10,
  },
  sortButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyTitle: {
    fontSize: 18,
    color: "#3e3e3e",
    marginTop: 20,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
  },
  loginButton: {
    backgroundColor: "#ff3f6c",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 10,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  transactionCard: {
    backgroundColor: "#fff",
    margin: 15,
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  transactionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  transactionId: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  transactionDate: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  transactionAmountContainer: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  transactionStatus: {
    fontSize: 12,
    marginTop: 2,
  },
  transactionDetails: {
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 10,
    marginTop: 10,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  detailLabel: {
    fontSize: 14,
    color: "#666",
  },
  detailValue: {
    fontSize: 14,
    color: "#3e3e3e",
    fontWeight: "500",
  },
  downloadButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ff3f6c",
  },
  downloadButtonText: {
    color: "#ff3f6c",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 5,
  },
});