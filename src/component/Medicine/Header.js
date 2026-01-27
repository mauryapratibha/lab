import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import UploadPriscription from "./UploadPriscription"; // ✅ correct import

export default function MedicineRow() {
  const [showSlider, setShowSlider] = useState(false);

  const handleOpenSlider = () => setShowSlider(true);
  const handleCloseSlider = () => setShowSlider(false);

  return (
    <div className="container py-4 position-relative">
      <div className="row g-3 align-items-stretch">
        {/* 🩺 Card 1: Call To Order */}
        <div className="col-12 col-md-2">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <h4 className="fw-bold text-secondary mb-3">Call To Order</h4>
              <p className="card-text text-muted small">
                Directly call our customer support to place your order.
              </p>
            </div>
          </div>
        </div>

        {/* 💊 Card 2: No Prescription */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <h4 className="fw-bold text-secondary mb-3">No Prescription?</h4>
              <p className="card-text text-muted">
                Search, add medicines & select FREE doctor consultation at
                checkout.
              </p>
            </div>
          </div>
        </div>

        {/* 📄 Card 3: Upload Prescription */}
        <div className="col-12 col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <h4 className="fw-bold text-secondary mb-3">
                Order using prescription
              </h4>
              <p className="card-text text-muted">
                Upload prescription and we will help place order on your behalf.
              </p>

              <button
                className="btn btn-danger rounded-pill w-100 py-2"
                onClick={handleOpenSlider}
              >
                Upload Prescription
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Right-side Slider Popup */}
      {showSlider && <UploadPriscription onClose={handleCloseSlider} />}
    </div>
  );
}
