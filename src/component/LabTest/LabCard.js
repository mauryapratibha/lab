import React from "react";
import { useNavigate } from "react-router-dom";

export default function LabCard({ lab }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    if (lab.id) navigate(`/LabDetails/${lab.id}`);
  };

  return (
    <div
      className="lab-card shadow-sm"
      style={{
        width: "250px",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.4s ease, box-shadow 0.4s ease",
        perspective: "1000px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05) translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1) translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
      }}
    >
      {/* Image Section */}
      <div style={{ position: "relative" }}>
        <img
          src={
            lab.image ||
            "https://placehold.co/400x250?text=No+Image+Available&font=roboto"
          }
          alt={lab.name}
          style={{
            width: "100%",
            height: "160px",
            objectFit: "cover",
            display: "block",
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
          }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://placehold.co/400x250?text=Image+Not+Found&font=roboto";
          }}
        />
        {/* Email Badge */}
        <div
          style={{
            position: "absolute",
            bottom: "8px",
            right: "8px",
            background: "rgba(255, 255, 255, 0.9)",
            borderRadius: "8px",
            padding: "4px 8px",
            fontSize: "0.75rem",
            fontWeight: "600",
            color: "#d63384",
          }}
        >
          {lab.email || "Contact N/A"}
        </div>
      </div>

      {/* Details Section */}
      <div className="card-body d-flex flex-column justify-content-between p-3">
        <div>
          <h6
            className="fw-bold text-dark mb-1"
            style={{ fontSize: "1rem", minHeight: "24px" }}
          >
            {lab.name}
          </h6>

          <p
            className="text-muted small mb-1"
            style={{ minHeight: "40px", fontSize: "0.85rem" }}
          >
            <strong>Address:</strong> {lab.address || "No address available."}
          </p>

          {lab.distanceKm !== undefined && (
            <p className="text-muted small mb-0" style={{ fontSize: "0.85rem" }}>
              <strong>Distance:</strong> {lab.distanceKm.toFixed(2)} km
            </p>
          )}
        </div>

        <button
          onClick={handleViewDetails}
          className="btn btn-danger btn-sm w-100 fw-semibold mt-2"
          style={{
            borderRadius: "10px",
            border: "none",
            transition: "all 0.3s ease",
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}
