import React, { useState } from "react";
import { API_BASE_URL } from "../config";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import "./DishDetails.css";


const fetchDish = async (dish_id) => {
  const response = await axios.get(`${API_BASE_URL}/dish/${dish_id}`);
  return response.data;
};

const fetchReviews = async (dish_id) => {
  const response = await axios.get(`${API_BASE_URL}/reviews/${dish_id}`);
  return response.data;
};

function DishDetails() {
  const { dish_id } = useParams();
  const queryClient = useQueryClient();
  
  const [rating, setRating] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  
  const [validationError, setValidationError] = useState("");

  
  const { data: dish, isLoading: isLoadingDish, isError: isErrorDish } = useQuery({
    queryKey: ["dish", dish_id],
    queryFn: () => fetchDish(dish_id),
  });

  
  const { data: reviews, isLoading: isLoadingReviews, isError: isErrorReviews } = useQuery({
    queryKey: ["reviews", dish_id],
    queryFn: () => fetchReviews(dish_id),
  });

  
  const submitReviewMutation = async (newReview) => {
    const response = await axios.post(`${API_BASE_URL}/reviews`, newReview);
    return response.data;
  };

  const mutation = useMutation({
    mutationFn: submitReviewMutation,
    onSuccess: (data) => {
      const finalMessage = data.coupon || data.message || "Review added successfully!";
      setCouponMessage(finalMessage);
      setValidationError("");

      queryClient.invalidateQueries({ queryKey: ["reviews", dish_id] });
      queryClient.invalidateQueries({ queryKey: ["dish", dish_id] });

      setRating("");
      setReviewText("");
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.error || error.message || "Failed to submit review";
      setValidationError(errorMessage);
    },
  });

  
  const handleSubmitReview = () => {
    setValidationError("");
    setCouponMessage("");

    
    if (!rating) {
      setValidationError("Please select a rating.");
      return;
    }

    const ratingNum = parseInt(rating);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      setValidationError("Rating must be between 1 and 5.");
      return;
    }

    
    if (!reviewText || reviewText.trim().length === 0) {
      setValidationError("Please write a review.");
      return;
    }

    if (reviewText.trim().length < 10) {
      setValidationError("Review must be at least 10 characters long.");
      return;
    }

    if (reviewText.trim().length > 1000) {
      setValidationError("Review must be less than 1000 characters.");
      return;
    }

    mutation.mutate({
      dish_id: dish_id,
      rating: ratingNum,
      review_text: reviewText.trim(),
    });
  };

  if (isLoadingDish || isLoadingReviews) return <h2>Loading...</h2>;
  if (isErrorDish || isErrorReviews) return <h2>Error loading details.</h2>;

  const finalReviews = reviews || [];

  return (
    <div className="details-container">
      <img
        src={dish.image_url || 'https://via.placeholder.com/400?text=No+Image'}
        alt={dish.name}
        className="details-img"
      />

      <h2>{dish.name}</h2>
      <p className="details-desc">{dish.description}</p>

      <h3>Average Rating: {dish.avg_rating || "No ratings yet"}</h3>

      <hr />

      {/* Review Form - Hidden from Admins */}
      {!localStorage.getItem("token") && (
        <>
          <h3>Write a Review</h3>
          <select
            className="details-input"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="">Choose Rating</option>
            <option value="1">1 </option>
            <option value="2">2 </option>
            <option value="3">3 </option>
            <option value="4">4 </option>
            <option value="5">5 </option>
          </select>

          <textarea
            className="details-input"
            placeholder="Write your review (at least 10 characters)..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            maxLength={1000}
          ></textarea>

          {/* Character count */}
          <p className="char-count">
            {reviewText.length} / 1000 characters
          </p>

          <button 
            className="btn-submit" 
            onClick={handleSubmitReview}
            disabled={mutation.isLoading}
          >
            {mutation.isLoading ? "Submitting..." : "Submit Review"}
          </button>

          {/* FIXED: Display validation errors */}
          {validationError && <p className="error-message">{validationError}</p>}
          
          {/* Display the coupon message returned from the server */}
          {couponMessage && <p className="coupon-message">{couponMessage}</p>}
        </>
      )}

      <hr />

      {/* Reviews List */}
      <h3>Reviews ({finalReviews.length})</h3>
      {finalReviews.length === 0 && <p>No reviews yet. Be the first to review!</p>}

      {finalReviews.map((r) => (
        <div className="review-card" key={r.review_id}>
          <h4>{r.rating}</h4>
          <p>{r.review_text}</p>
          <small>{new Date(r.created_at).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}

export default DishDetails;
