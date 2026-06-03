import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaStar, FaEdit, FaTrash } from "react-icons/fa";

const API_BASE = process.env.REACT_APP_API_URL;

const TestRating = ({ testId }) => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [review, setReview] = useState("");
  const [ratingList, setRatingList] = useState([]);
  const [showRatingSection, setShowRatingSection] = useState(false);
  const [myRatingId, setMyRatingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
  const userId = Number(user?.userId);

  const CATEGORY_ID = 2; // hardcoded category

  /* ================= API ================= */
  const getRatings = (categoryId, productId) =>
    axios.get(`${API_BASE}Rating/GetRatingDetail?CategoryId=${categoryId}&ProductId=${productId}`);
  const insertRating = (payload) =>
    axios.post(`${API_BASE}Rating/InsertRating`, payload, { headers: { "Content-Type": "application/json" } });
  const updateRating = (payload) =>
    axios.post(`${API_BASE}Rating/RatingUpdate`, payload, { headers: { "Content-Type": "application/json" } });
  const deleteRating = (ratingId) =>
    axios.get(`${API_BASE}Rating/RatingDelete?Id=${ratingId}`);

  /* ================= Fetch Ratings ================= */
  const fetchRatings = async (productId) => {
    try {
      const res = await getRatings(CATEGORY_ID, productId);
      const list = res.data || [];
      setRatingList(list);

      if (!list.length) {
        setAverageRating(0);
        setMyRatingId(null);
        setSelectedRating(0);
        setReview("");
        return;
      }

      const avg = list.reduce((sum, r) => sum + r.ratingpoint, 0) / list.length;
      setAverageRating(avg);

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

  useEffect(() => {
    if (!testId) return;
    fetchRatings(Number(testId));
  }, [testId]);

  /* ================= Insert / Update ================= */
  const handleSubmitRating = async () => {
    if (!selectedRating) return alert("Please select rating");
    if (!userId) return alert("User not logged in");

    const payload = {
      ratingId: myRatingId ? Number(myRatingId) : 0,
      remark: review || "",
      ratingpoint: Number(selectedRating),
      userId: Number(userId),
      categoryId: CATEGORY_ID,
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
      fetchRatings(testId);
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
      fetchRatings(testId);
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete failed");
    }
  };

  /* ================= UI ================= */
 return (
  <div className="bg-white rounded-xl border shadow-sm p-4 space-y-4">

    {/* HEADER */}
    <div className="flex items-center justify-between">
      <h5 className="font-semibold text-gray-800">
        Ratings & Reviews
      </h5>

      <div className="text-right">
        <p className="text-lg font-bold text-green-600">
          {averageRating.toFixed(1)} ⭐
        </p>
        <p className="text-xs text-gray-500">
          {ratingList.length} reviews
        </p>
      </div>
    </div>

    {/* BUTTON */}
    {!showRatingSection && (
      <button
        onClick={() => setShowRatingSection(true)}
        className="w-full border border-blue-500 text-blue-500 py-2 rounded-lg text-sm font-medium hover:bg-blue-50"
      >
        {myRatingId ? "Edit your rating" : "Rate this test"}
      </button>
    )}

    {/* RATING INPUT */}
    {showRatingSection && (
      <div className="space-y-3">

        {/* STARS */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <FaStar
              key={s}
              size={24}
              className="cursor-pointer transition"
              color={s <= (hover || selectedRating) ? "#facc15" : "#d1d5db"}
              onMouseEnter={() => setHover(s)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setSelectedRating(s)}
            />
          ))}
        </div>

        {/* TEXTAREA */}
        <textarea
          className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        {/* ACTION BUTTONS */}
        <div className="flex gap-2">
          <button
            onClick={handleSubmitRating}
            className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600"
          >
            {myRatingId ? "Update" : "Submit"}
          </button>

          {myRatingId && (
            <button
              onClick={handleDeleteRating}
              className="bg-red-500 text-white px-4 rounded-lg text-sm hover:bg-red-600"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    )}

    {/* ALL REVIEWS */}
    {ratingList.length > 0 && (
      <div className="space-y-2">
        <h6 className="text-sm font-semibold text-gray-700">
          All Reviews
        </h6>

        {ratingList.map((r) => (
          <div
            key={r.id}
            className="border rounded-lg p-3 bg-gray-50"
          >
            <div className="flex justify-between items-center">

              {/* STARS */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <FaStar
                    key={s}
                    size={14}
                    color={s <= r.ratingpoint ? "#facc15" : "#d1d5db"}
                  />
                ))}
              </div>

              {/* ACTIONS */}
              {Number(r.created_by) === userId && (
                <div className="flex gap-2">
                  <FaEdit
                    className="text-blue-500 cursor-pointer"
                    onClick={() => setShowRatingSection(true)}
                  />
                  <FaTrash
                    className="text-red-500 cursor-pointer"
                    onClick={handleDeleteRating}
                  />
                </div>
              )}
            </div>

            {/* REVIEW */}
            {r.remark && (
              <p className="text-xs text-gray-600 mt-1">
                {r.remark}
              </p>
            )}
          </div>
        ))}
      </div>
    )}
  </div>
);
};

export default TestRating;