import React, { useEffect, useState } from "react";
import { getWishlistById } from "../../services/Cart/GetWishList";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId =
    localStorage.getItem("userId") ||
    localStorage.getItem("user_id") ||
    JSON.parse(localStorage.getItem("medarphaUser"))?.userId ||
    "";

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        if (!userId) {
          setError("⚠️ Please log in to view your wishlist.");
          setLoading(false);
          return;
        }

        const data = await getWishlistById(userId);

        if (Array.isArray(data)) setWishlist(data);
        else if (Array.isArray(data?.data)) setWishlist(data.data);
        else setWishlist([]);
      } catch (err) {
        setError("Failed to load wishlist");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [userId]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-danger" role="status"></div>
        <p className="mt-2 text-secondary">Loading your wishlist...</p>
      </div>
    );

  if (error)
    return (
      <div className="text-center mt-5 text-danger fw-semibold">{error}</div>
    );

  return (
    <div style={{ overflowX: "auto", whiteSpace: "nowrap", paddingBottom: "10px" }}>
      {wishlist.length === 0 ? (
        <div className="text-center text-muted py-4">
          <p className="fs-6">Your wishlist is empty</p>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "15px" }}>
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="card border-0 shadow-sm"
              style={{
                display: "inline-block",
                width: "330px",
                maxWidth: "340px",
                borderRadius: "16px",
                cursor: "pointer",
              }}
            >
              <img
                src={
                  item.testImage
                    ? `https://www.online-tech.in/TestMasterImage/${item.testImage}`
                    : "https://via.placeholder.com/300x200?text=No+Image"
                }
                alt={item.testName}
                className="card-img-top"
                style={{
                  height: "200px",
                  objectFit: "cover",
                  borderTopLeftRadius: "16px",
                  borderTopRightRadius: "16px",
                }}
              />

              <div className="card-body text-center">
                <h6 className="fw-semibold text-dark mb-1">{item.testName}</h6>
                <p className="text-muted small mb-2">{item.testCategory}</p>

                <button className="btn btn-outline-danger btn-sm rounded-pill px-3">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
