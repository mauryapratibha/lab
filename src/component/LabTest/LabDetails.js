import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";
import TestDetails from "./TestDetails";
import "bootstrap/dist/css/bootstrap.min.css";

import { fetchLabTests } from "../../services/LabTestApi/LabDetails";
import { fetchLabsData } from "../../services/LabTestApi/LabList";
import { fetchWishlistByCustomer, addWishlistItem } from "../../services/LabTestApi/Wishlist/AddWishlist";

const API_BASE = process.env.REACT_APP_API_URL?.replace(/api\/?$/, "");

export default function LabDetails() {
  const { id } = useParams();
  const labId = Number(id);
  const { addToCart } = useCart();

  const [lab, setLab] = useState({});
  const [tests, setTests] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedTestId, setSelectedTestId] = useState(null);

  useEffect(() => {
    const loadLabData = async () => {
      try {
        const labs = await fetchLabsData();
        const selectedLab = labs.find((l) => l.id === labId) || {};
        setLab(selectedLab);

        const res = await fetchLabTests(labId);
        setTests(res || []);
      } catch {
        toast.error("Failed to load lab data");
      }
    };
    loadLabData();
  }, [labId]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
    if (!user?.userId) return;
    fetchWishlistByCustomer(user.userId)
      .then((d) => setWishlist(d.map((i) => i.productId)))
      .catch(() => {});
  }, []);

  const addToWishlist = async (test) => {
    const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
    if (!user?.userId) return toast.error("Please login first!");
    if (wishlist.includes(test.testID)) return toast.info("Already in wishlist ❤️");
    try {
      await addWishlistItem(user.userId, test.testID);
      setWishlist((prev) => [...prev, test.testID]);
      toast.success("Added to wishlist ❤️");
    } catch {
      toast.error("Failed to add!");
    }
  };

  return (
    <div className="container py-4">
      {/* ================= LAB HEADER ================= */}
      <div className="row g-4 mb-5 align-items-start">
        {/* LEFT IMAGE + THUMBNAILS */}
        <div className="col-lg-5">
          <div className="border rounded shadow-sm p-3 bg-white text-center mb-3">
            <img
              src={lab.image || "https://placehold.co/400x350"}
              alt={lab.name || "Lab"}
              style={{ width: "100%", height: "350px", objectFit: "contain" }}
              className="rounded"
            />
          </div>

          {/* Optional Thumbnail Strip */}
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={lab.image || "https://placehold.co/70x70"}
                className="rounded border"
                style={{ width: "70px", height: "70px", cursor: "pointer", objectFit: "contain" }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT DETAILS */}
        <div className="col-lg-7">
          <h2 className="fw-bold mb-2">{lab.name || "Lab Name"}</h2>
          <div className="d-flex align-items-center mb-2">
            <span className="badge bg-success me-2 px-2 py-1" style={{ fontSize: "0.9rem" }}>
              {(lab.rating ?? 4.5).toFixed(1)} <FaStar size={12} />
            </span>
            <span className="text-primary small" style={{ cursor: "pointer" }}>
              2900 Ratings | 1800 Reviews
            </span>
          </div>
          <div className="mb-3 text-muted">
            <FaMapMarkerAlt /> {lab.address || "Lab Address"}
          </div>

          <h3 className="text-danger fw-bold mb-2">
            Starting at ₹{tests[0]?.testPrice ?? 399}
          </h3>
          <div className="text-muted mb-4 small">Inclusive of all taxes</div>

          <div className="d-flex gap-2 mb-4 flex-wrap">
            <button className="btn btn-warning fw-semibold px-4 shadow-sm">Add to Cart</button>
            <button className="btn btn-danger fw-semibold px-4 shadow-sm">Buy Now</button>
          </div>

          <ul className="list-unstyled text-muted small">
            <li>✔ Certified Diagnostic Lab</li>
            <li>✔ Free Sample Collection</li>
            <li>✔ Report within 24 hours</li>
          </ul>
        </div>
      </div>

      {/* ================= AVAILABLE TESTS ================= */}
      <div className="mt-5">
        <h4 className="fw-bold mb-3 text-danger">Available Tests</h4>
      <div className="row g-4">
        {tests.map((test) => {
            const isWishlisted = wishlist.includes(test.testID);
            const imageUrl = test.testImage
              ? `${API_BASE}TestMasterImage/${test.testImage}`
              : "https://placehold.co/300x300";

          return (
              <div key={test.testID} className="col-6 col-md-4 col-lg-3">
              <div
                  className="card border-0 shadow-sm h-100 position-relative overflow-hidden"
                style={{
                    cursor: "pointer",
                  borderRadius: "12px",
                  transition: "transform 0.3s",
                  cursor: "pointer"
                }}
              >
                {/* Wishlist */}
                <div
                  className="position-absolute top-0 end-0 m-2"
                  style={{ zIndex: 2 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToWishlist(test);
                    }}
                >
                  {isWishlisted ? (
                    <FaHeart color="red" size={20} />
                  ) : (
                    <FaRegHeart color="#555" size={20} />
                  )}
                </div>

                {/* Image */}
                <img
                    src={imageUrl}
                    alt={test.testName}
                    className="card-img-top p-2 rounded"
                  style={{
                      height: "180px",
                    objectFit: "contain",
                    borderRadius: "12px"
                  }}
                    onClick={() => setSelectedTestId(test.testID)}
                    onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />

                <div className="card-body text-center p-3">
                    <h6 className="fw-semibold mb-1">{test.testName}</h6>
                  <div className="d-flex justify-content-center align-items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        size={12}
                          color={i < Math.round(test.rating ?? 4) ? "#ffc107" : "#e4e5e9"}
                      />
                    ))}
                      <small className="text-muted ms-2">{test.reviews ?? 120} reviews</small>
                  </div>
                    <div className="fw-bold text-dark mb-2">₹{test.testPrice}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>

      {/* ================= TEST DETAILS SLIDER ================= */}
      {selectedTestId && <TestDetails id={selectedTestId} />}
    </div>
  );
}
