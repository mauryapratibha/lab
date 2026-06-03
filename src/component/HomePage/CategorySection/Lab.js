import React from "react";
import { useNavigate } from "react-router-dom";

export default function Lab({ lab }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    console.log("🟢 CLICKED LAB:", lab); // DEBUG

    if (lab?.id) {
      navigate(`/LabDetails/${lab.id}`, {
        state: { lab }, // ✅ FULL LAB PASS
      });
    }
  };

  // ✅ Safety
  if (!lab) return null;

  return (
    <div
      className="lab-card shadow-sm"
      style={{
        width: "250px",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onClick={handleViewDetails} // ✅ FULL CARD CLICKABLE
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
      }}
    >
      {/* IMAGE */}
      <img
        src={
          lab?.image ||
          "https://placehold.co/400x250?text=No+Image+Available"
        }
        alt={lab?.name}
        style={{
          width: "100%",
          height: "160px",
          objectFit: "cover",
        }}
        onError={(e) => {
          e.target.src =
            "https://placehold.co/400x250?text=Image+Not+Found";
        }}
      />

      {/* DETAILS */}
      <div className="p-3">
        <h6 className="fw-bold text-dark mb-1">
          {lab?.name || "Unnamed Lab"}
        </h6>

        <p className="text-muted small mb-1">
          {lab?.address || "No address available"}
        </p>

        {lab?.distanceKm !== undefined && (
          <p className="text-muted small mb-0">
            {lab.distanceKm.toFixed(2)} km away
          </p>
        )}
      </div>
    </div>
  );
}