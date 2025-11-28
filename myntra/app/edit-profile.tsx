import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import * as React from "react";
import { User, Mail, Phone } from "lucide-react-native";
import { useAuth } from "@/context/AuthContext";

type ProfileData = {
  name: string;
  email: string;
  phone: string;
};

export default function EditProfile() {
  const router = useRouter();
  const { user } = useAuth();
  const [profileData, setProfileData] = React.useState<ProfileData>({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
  });

  const handleSave = () => {
    // In a real app, you would save this to your backend
    Alert.alert(
      "Profile Updated",
      "Your profile information has been updated successfully!",
      [{ text: "OK", onPress: () => router.back() }]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <User size={40} color="#fff" />
          </View>
          <TouchableOpacity style={styles.changePhotoButton}>
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formGroup}>
          <View style={styles.inputContainer}>
            <User size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={profileData.name}
              onChangeText={(text) => setProfileData({...profileData, name: text})}
            />
          </View>
        </View>

        <View style={styles.formGroup}>
          <View style={styles.inputContainer}>
            <Mail size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={profileData.email}
              onChangeText={(text) => setProfileData({...profileData, email: text})}
              keyboardType="email-address"
              editable={false}
            />
          </View>
          <Text style={styles.inputHelpText}>
            Email cannot be changed
          </Text>
        </View>

        <View style={styles.formGroup}>
          <View style={styles.inputContainer}>
            <Phone size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={profileData.phone}
              onChangeText={(text) => setProfileData({...profileData, phone: text})}
              keyboardType="phone-pad"
            />
          </View>
        </View>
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
  backButton: {
    fontSize: 16,
    color: "#666",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  saveButton: {
    fontSize: 16,
    color: "#ff3f6c",
    fontWeight: "bold",
  },
  content: {
    flex: 1,
  },
  avatarContainer: {
    alignItems: "center",
    marginVertical: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#ff3f6c",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  changePhotoButton: {
    padding: 10,
  },
  changePhotoText: {
    color: "#ff3f6c",
    fontSize: 16,
    fontWeight: "bold",
  },
  formGroup: {
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    padding: 15,
    fontSize: 16,
  },
  inputHelpText: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
    marginLeft: 15,
  },
});