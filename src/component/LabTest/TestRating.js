import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaStar, FaEdit, FaTrash } from "react-icons/fa";

const API_BASE = process.env.REACT_APP_API_URL;

const TestRating = ({ testId }) => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [categoryId, setCategoryId] = useState(null);
  const [review, setReview] = useState("");
  const [ratingList, setRatingList] = useState([]);
  const [showRatingSection, setShowRatingSection] = useState(false);
  const [myRatingId, setMyRatingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
  const userId = Number(user?.userId);

  /* ================= API ================= */
  const getAllTests = () => axios.get(`${API_BASE}Lab/GetTestAll`);
  const getRatings = (categoryId, productId) =>
    axios.get(`${API_BASE}Rating/GetRatingDetail?CategoryId=${categoryId}&ProductId=${productId}`);
  const insertRating = (payload) =>
    axios.post(`${API_BASE}Rating/InsertRating`, payload, { headers: { "Content-Type": "application/json" } });
  const updateRating = (payload) =>
    axios.post(`${API_BASE}Rating/RatingUpdate`, payload, { headers: { "Content-Type": "application/json" } });
  const deleteRating = (ratingId) =>
    axios.get(`${API_BASE}Rating/RatingDelete?Id=${ratingId}`);

  /* ================= Load category ================= */
  useEffect(() => {
    if (!testId) return;
    const loadCategory = async () => {
      try {
        const res = await getAllTests();
        const test = res.data.find((t) => Number(t.testID) === Number(testId));
        if (!test) return;

        setCategoryId(Number(test.categoryID));
        fetchRatings(Number(test.categoryID), Number(testId));
      } catch (err) {
        console.error("Category load error:", err);
      }
    };
    loadCategory();
  }, [testId]);

  /* ================= Fetch Ratings ================= */
  const fetchRatings = async (catId, productId) => {
    try {
      const res = await getRatings(catId, productId);
      const list = res.data || [];
      setRatingList(list);

      if (!list.length) {
        setAverageRating(0);
        setMyRatingId(null);
        setSelectedRating(0);
        setReview("");
        return;
      }

      // Average rating
      const avg = list.reduce((sum, r) => sum + r.ratingpoint, 0) / list.length;
      setAverageRating(avg);

      // Logged-in user rating
      const myRatings = list.filter((r) => Number(r.created_by) === userId);
      if (myRatings.length) {
        const latest = myRatings.sort((a, b) => new Date(b.created_date) - new Date(a.created_date))[0];
        setMyRatingId(latest.id);
        setSelectedRating(latest.ratingpoint);
        setReview(latest.remark || "");
      } else {
        setMyRatingId(null);
      }
    } catch (err) {
      console.error("Fetch rating error:", err);
    }
  };

  /* ================= Insert / Update ================= */
  const handleSubmitRating = async () => {
    if (!selectedRating) return alert("Please select rating");
    if (!categoryId) return alert("Category not loaded");
    if (!userId) return alert("User not logged in");

    const payload = {
      ratingId: myRatingId ? Number(myRatingId) : 0,
      remark: review || "",
      ratingpoint: Number(selectedRating),
      userId: Number(userId),
      categoryId: Number(categoryId),
      productId: Number(testId),
    };

    try {
      if (myRatingId) {
        await updateRating(payload);
        alert("✅ Rating updated");
      } else {
        await insertRating(payload);
        alert("✅ Rating submitted");
      }
      fetchRatings(categoryId, testId);
      setShowRatingSection(false);
    } catch (err) {
      console.error("Submit error:", err);
      alert("Insert / Update failed");
    }
  };

  /* ================= Delete ================= */
  const handleDeleteRating = async () => {
    if (!myRatingId) return;
    if (!window.confirm("Delete your rating?")) return;

    try {
      await deleteRating(myRatingId);
      setSelectedRating(0);
      setReview("");
      setMyRatingId(null);
      setShowRatingSection(false);
      fetchRatings(categoryId, testId);
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete failed");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="card p-3 shadow-sm">
      <h5 className="fw-bold">Product Ratings & Reviews</h5>
      <h3 className="text-success">
        {averageRating.toFixed(1)} ⭐ ({ratingList.length})
      </h3>

      {!showRatingSection && (
        <button
          className="btn btn-outline-primary w-100 mb-3"
          onClick={() => setShowRatingSection(true)}
        >
          {myRatingId ? "Edit your rating" : "Rate this product"}
        </button>
      )}

      {showRatingSection && (
        <>
          <div className="mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <FaStar
                key={s}
                size={26}
                style={{ cursor: "pointer" }}
                color={s <= (hover || selectedRating) ? "#ffc107" : "#ccc"}
                onMouseEnter={() => setHover(s)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setSelectedRating(s)}
              />
            ))}
          </div>

          <textarea
            className="form-control mb-2"
            placeholder="Write your review"
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />

          <div className="d-flex gap-2">
            <button
              className="btn btn-primary flex-grow-1"
              onClick={handleSubmitRating}
            >
              {myRatingId ? "Update Rating" : "Submit Rating"}
            </button>
            {myRatingId && (
              <button className="btn btn-danger" onClick={handleDeleteRating}>
                Delete
              </button>
            )}
          </div>
        </>
      )}

      {/* ================= All users ratings (Read-only) ================= */}
      {ratingList.length > 0 && (
        <div className="mt-3">
          <h6 className="fw-bold mb-2">All Ratings</h6>
          {ratingList.map((r) => (
            <div key={r.id} className="border rounded p-2 mb-2 bg-light">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <FaStar
                      key={s}
                      size={16}
                      color={s <= r.ratingpoint ? "#ffc107" : "#ccc"}
                    />
                  ))}
                </div>
                {Number(r.created_by) === userId && (
                  <div>
                    <FaEdit
                      className="text-primary me-2"
                      style={{ cursor: "pointer" }}
                      onClick={() => setShowRatingSection(true)}
                    />
                    <FaTrash
                      className="text-danger"
                      style={{ cursor: "pointer" }}
                      onClick={handleDeleteRating}
                    />
                  </div>
                )}
              </div>
              {r.remark && <p className="mb-1 mt-1 text-muted">{r.remark}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TestRating;
