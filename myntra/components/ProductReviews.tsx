import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  ScrollView,
  Image,
} from "react-native";
import { Star, StarHalf, StarOff } from "lucide-react-native";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { useAppTheme } from "@/hooks/useAppTheme";

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

interface Review {
  _id: string;
  userId: string;
  rating: number;
  comment: string;
  userName: string;
  userAvatar?: string;
  createdAt: string;
}

interface ProductReviewsProps {
  productId: string;
  initialAverageRating: number;
  initialTotalReviews: number;
  onRatingUpdate: (averageRating: number, totalReviews: number) => void;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({
  productId,
  initialAverageRating,
  initialTotalReviews,
  onRatingUpdate,
}) => {
  const { user } = useAuth();
  const { theme } = useAppTheme();
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [averageRating, setAverageRating] = React.useState(initialAverageRating);
  const [totalReviews, setTotalReviews] = React.useState(initialTotalReviews);
  const [loading, setLoading] = React.useState(true);
  const [showReviewModal, setShowReviewModal] = React.useState(false);
  const [rating, setRating] = React.useState(0);
  const [comment, setComment] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/review/${productId}/reviews`);
      setReviews(response.data.reviews);
      setAverageRating(response.data.averageRating);
      setTotalReviews(response.data.totalReviews);
      onRatingUpdate(response.data.averageRating, response.data.totalReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      Alert.alert("Error", "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!user) {
      Alert.alert("Login Required", "Please login to submit a review");
      return;
    }

    if (rating === 0) {
      Alert.alert("Rating Required", "Please select a rating");
      return;
    }

    if (comment.trim().length === 0) {
      Alert.alert("Comment Required", "Please enter your review comment");
      return;
    }

    try {
      setSubmitting(true);
      await axios.post(`${API_URL}/review/${productId}/reviews`, {
        userId: user._id,
        rating,
        comment,
      });

      // Reset form
      setRating(0);
      setComment("");
      setShowReviewModal(false);

      // Refresh reviews
      fetchReviews();

      Alert.alert("Success", "Thank you for your review!");
    } catch (error) {
      console.error("Error submitting review:", error);
      Alert.alert("Error", "Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={20} color="#FFD700" fill="#FFD700" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<StarHalf key={i} size={20} color="#FFD700" fill="#FFD700" />);
      } else {
        stars.push(<StarOff key={i} size={20} color="#DDDDDD" />);
      }
    }

    return <View style={styles.starsContainer}>{stars}</View>;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.card }]}>
        <Text style={{ color: theme.text }}>Loading reviews...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      {/* Rating Summary */}
      <View style={styles.ratingSummary}>
        <View style={styles.ratingValueContainer}>
          <Text style={[styles.ratingValue, { color: theme.text }]}>{averageRating.toFixed(1)}</Text>
          <Text style={[styles.totalReviews, { color: theme.secondaryText }]}>
            {totalReviews} {totalReviews === 1 ? "Review" : "Reviews"}
          </Text>
        </View>
        <View style={styles.starsContainerLarge}>
          {renderStars(averageRating)}
        </View>
      </View>

      {/* Write Review Button */}
      <TouchableOpacity
        style={[styles.writeReviewButton, { backgroundColor: theme.primary }]}
        onPress={() => {
          if (!user) {
            Alert.alert("Login Required", "Please login to submit a review");
            return;
          }
          setShowReviewModal(true);
        }}
      >
        <Text style={styles.writeReviewButtonText}>Write a Review</Text>
      </TouchableOpacity>

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <ScrollView style={styles.reviewsList}>
          {reviews.map((review) => (
            <View key={review._id} style={styles.reviewItem}>
              <View style={styles.reviewHeader}>
                <View style={styles.userInfo}>
                  {review.userAvatar ? (
                    <Image
                      source={{ uri: review.userAvatar }}
                      style={styles.userAvatar}
                    />
                  ) : (
                    <View style={[styles.userAvatarPlaceholder, { backgroundColor: theme.border }]} />
                  )}
                  <View>
                    <Text style={[styles.userName, { color: theme.text }]}>{review.userName}</Text>
                    <Text style={[styles.reviewDate, { color: theme.secondaryText }]}>
                      {formatDate(review.createdAt)}
                    </Text>
                  </View>
                </View>
                <View style={styles.reviewStars}>{renderStars(review.rating)}</View>
              </View>
              <Text style={[styles.reviewComment, { color: theme.text }]}>{review.comment}</Text>
            </View>
          ))}
        </ScrollView>
      ) : (
        <Text style={[styles.noReviews, { color: theme.secondaryText }]}>
          No reviews yet. Be the first to review this product!
        </Text>
      )}

      {/* Review Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showReviewModal}
        onRequestClose={() => setShowReviewModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Write a Review</Text>
            
            {/* Rating Selector */}
            <View style={styles.ratingSelector}>
              <Text style={[styles.ratingLabel, { color: theme.text }]}>Your Rating</Text>
              <View style={styles.starSelector}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    onPress={() => setRating(star)}
                    style={styles.starButton}
                  >
                    {star <= rating ? (
                      <Star size={32} color="#FFD700" fill="#FFD700" />
                    ) : (
                      <StarOff size={32} color={theme.secondaryText} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Comment Input */}
            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, { color: theme.text }]}>Your Review</Text>
              <TextInput
                style={[styles.commentInput, { 
                  backgroundColor: theme.background,
                  color: theme.text,
                  borderColor: theme.border
                }]}
                multiline
                numberOfLines={4}
                value={comment}
                onChangeText={setComment}
                placeholder="Share your thoughts about this product..."
                placeholderTextColor={theme.placeholder}
              />
            </View>

            {/* Buttons */}
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.cancelButton, { backgroundColor: theme.border }]}
                onPress={() => setShowReviewModal(false)}
                disabled={submitting}
              >
                <Text style={[styles.buttonText, { color: theme.text }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.submitButton, { backgroundColor: theme.primary }]}
                onPress={handleSubmitReview}
                disabled={submitting}
              >
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#ffffff",
    marginBottom: 10,
  },
  ratingSummary: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  ratingValueContainer: {
    alignItems: "center",
    marginRight: 20,
  },
  ratingValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  totalReviews: {
    fontSize: 14,
    color: "#666",
  },
  starsContainer: {
    flexDirection: "row",
  },
  starsContainerLarge: {
    flexDirection: "row",
  },
  writeReviewButton: {
    backgroundColor: "#ff3f6c",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  writeReviewButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  reviewsList: {
    maxHeight: 400,
  },
  reviewItem: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userAvatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: "#f0f0f0",
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  reviewDate: {
    fontSize: 12,
    color: "#666",
  },
  reviewStars: {
    flexDirection: "row",
  },
  reviewComment: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  noReviews: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    fontStyle: "italic",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#3e3e3e",
  },
  ratingSelector: {
    marginBottom: 20,
  },
  ratingLabel: {
    fontSize: 16,
    marginBottom: 10,
    color: "#3e3e3e",
  },
  starSelector: {
    flexDirection: "row",
    justifyContent: "center",
  },
  starButton: {
    marginHorizontal: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 10,
    color: "#3e3e3e",
  },
  commentInput: {
    borderWidth: 1,
    borderColor: "#f0f0f0",
    borderRadius: 8,
    padding: 10,
    textAlignVertical: "top",
    backgroundColor: "#f9f9f9",
    color: "#3e3e3e",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginRight: 10,
    backgroundColor: "#f0f0f0",
  },
  submitButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#ff3f6c",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ProductReviews;