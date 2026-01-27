import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function UploadPrescription({ onClose }) {
  const images = [
    "https://via.placeholder.com/500x300?text=Prescription+Guide+1",
    "https://via.placeholder.com/500x300?text=Prescription+Guide+2",
    "https://via.placeholder.com/500x300?text=Prescription+Guide+3",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
      {/* Overlay background */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        style={{ zIndex: 1040 }}
        onClick={onClose}
      ></div>

      {/* Right-side sliding panel */}
      <div
        className="position-fixed top-0 end-0 bg-white shadow-lg p-4"
        style={{
          width: "420px",
          height: "100vh",
          zIndex: 1051, // higher than overlay
          animation: "slideIn 0.4s ease forwards",
        }}
      >
        {/* Close Button */}
        <button
          className="btn-close position-absolute top-0 end-0 m-3"
          onClick={onClose}
        ></button>

        <h4 className="fw-bold text-danger mb-3 text-center">
          Upload Your Prescription
        </h4>

        {/* Image Slider */}
        <div className="mb-4 text-center">
          <img
            src={images[currentIndex]}
            alt="Prescription Slide"
            className="img-fluid rounded"
            style={{ height: "220px", objectFit: "cover" }}
          />
        </div>

        <p className="text-muted small text-center">
          Upload a clear image of your prescription to let our pharmacists help
          you place your order easily.
        </p>

        {/* Buttons */}
        <div className="d-grid gap-2 mt-4">
          <button className="btn btn-danger rounded-pill py-2">
            📤 Upload from Device
          </button>
          <button
            className="btn btn-outline-secondary rounded-pill py-2"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>

      {/* ✅ Slide Animation */}
      <style>
        {`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}
      </style>
    </>
  );
}
