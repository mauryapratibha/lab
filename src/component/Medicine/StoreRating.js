// src/component/Medicine/StoreRating.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";

export default function StoreRating({ productId, categoryId = 0, userId = 1 }) {
  const [userRating, setUserRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [showRating, setShowRating] = useState(false);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const API_BASE = process.env.REACT_APP_API_URL;

  // Fetch rating data
  useEffect(() => {
    const fetchRating = async () => {
      try {
        const res = await axios.get(
          `${API_BASE}Rating/GetRatingDetail?CategoryId=${categoryId}&ProductId=${productId}`
        );
        const data = res.data;
        setUserRating(data.userRating || 0);
        setAverageRating(data.averageRating || 0);
      } catch (err) {
        console.error("Rating fetch error:", err);
      }
    };

    fetchRating();
  }, [productId, categoryId, API_BASE]);

  const handleRatingSubmit = async (rate) => {
    setUserRating(rate);
    setLoading(true);

    const payload = {
      ProductId: productId,
      CategoryId: categoryId,
      UserId: userId,
      Rating: rate,
      Review: review,
      Date: new Date().toISOString(),
    };

    try {
      let response;
      if (userRating > 0) {
        response = await axios.put(`${API_BASE}Rating/RatingUpdate`, payload);
        console.log("Rating updated:", response.data);
      } else {
        response = await axios.post(`${API_BASE}Rating/InsertRating`, payload);
        console.log("Rating inserted:", response.data);
      }

      // Refresh average rating
      const res = await axios.get(
        `${API_BASE}Rating/GetRatingDetail?CategoryId=${categoryId}&ProductId=${productId}`
      );
      setUserRating(res.data.userRating || 0);
      setAverageRating(res.data.averageRating || 0);
      setSubmitted(true);
      setShowRating(false);
    } catch (err) {
      console.error("Rating submit error:", err);
      alert("Failed to submit rating!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-3 shadow-sm mb-4">
      <h5 className="fw-bold">Store Rating</h5>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <small className="text-muted">Avg: {averageRating.toFixed(1)}</small>
        {!showRating && !submitted && (
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => setShowRating(true)}
          >
            Rate This Product
          </button>
        )}
      </div>

      {showRating && !submitted && (
        <div>
          <div className="d-flex align-items-center mb-2">
            {[...Array(5)].map((_, index) => {
              const starValue = index + 1;
              return (
                <FaStar
                  key={index}
                  className={`fs-4 me-1 ${
                    starValue <= (hover || userRating)
                      ? "text-warning"
                      : "text-secondary"
                  }`}
                  onClick={() => handleRatingSubmit(starValue)}
                  onMouseEnter={() => setHover(starValue)}
                  onMouseLeave={() => setHover(null)}
                  style={{ cursor: "pointer" }}
                />
              );
            })}
            <span className="fw-bold fs-5 ms-2">{userRating.toFixed(1)}</span>
          </div>
          <textarea
            className="form-control mb-2"
            placeholder="Leave a review (optional)"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={2}
          ></textarea>
          {loading && <small className="text-muted">Submitting...</small>}
        </div>
      )}

      {submitted && (
        <div className="mt-2">
          <small className="text-success">
            Your rating: {userRating.toFixed(1)}
          </small>
        </div>
      )}
    </div>
  );
}
