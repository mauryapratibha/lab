import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function MedicineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [medicine, setMedicine] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchMedicine = async () => {
      try {
        const res = await axios.get(
          `https://online-tech.in/api/Medicine/GetMedicineById?id=${id}`
        );
        setMedicine(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMedicine();
  }, [id]);

  return (
    <>
      {/* Overlay */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        style={{ zIndex: 1040 }}
        onClick={() => navigate(-1)}
      ></div>

      {/* Sliding Panel */}
      <div
        className="position-fixed top-0 end-0 bg-white shadow-lg overflow-auto"
        style={{
          width: "420px",
          height: "100vh",
          zIndex: 1050,
          borderRadius: "0 0 0 20px",
          animation: "slideIn 0.3s ease forwards",
          display: "flex",
          flexDirection: "column",
          padding: "20px",
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => navigate(-1)}
          className="btn-close position-absolute top-0 end-0 m-3"
        ></button>

        {/* Only show content if medicine is loaded */}
        {medicine && (
          <>
            <h4 className="fw-bold text-danger text-center mb-4">
              {medicine.product}
            </h4>

            <div className="text-center mb-3">
              <img
                src={
                  medicine.image
                    ? `https://online-tech.in/MedicineImage/${medicine.image
                        .trim()
                        .replace(/\s/g, "%20")}`
                    : "https://placehold.co/150x150"
                }
                alt={medicine.product}
                className="img-fluid rounded shadow-sm"
                style={{
                  width: "180px",
                  height: "180px",
                  objectFit: "contain",
                  backgroundColor: "#f8f9fa",
                }}
              />
            </div>

            <div className="text-center mb-3">
              {medicine.mrpPrice && (
                <span className="text-muted text-decoration-line-through me-2 fs-6">
                  ₹{medicine.mrpPrice}
                </span>
              )}
              <span className="text-danger fw-bold fs-5">
                ₹{medicine.salePrice ?? "N/A"}
              </span>
            </div>

            <div className="mb-4 border-top pt-3">
              <p className="mb-2">
                <strong>Expiry:</strong>{" "}
                {medicine.expiry ? medicine.expiry.split("T")[0] : "N/A"}
              </p>
              <p className="mb-2">
                <strong>Store:</strong> {medicine.storeId}
              </p>
              {medicine.description && (
                <p className="mb-2 text-muted" style={{ fontSize: "0.9rem" }}>
                  {medicine.description}
                </p>
              )}
            </div>

            <Link
              to={`/get-medicine-by-store/${medicine.storeId}`}
              className="btn btn-danger w-100 rounded-pill py-2 fw-semibold mt-auto"
            >
              Back to Store
            </Link>
          </>
        )}

        {/* slide animation */}
        <style>
          {`
            @keyframes slideIn {
              from { transform: translateX(100%); }
              to   { transform: translateX(0); }
            }
          `}
        </style>
      </div>
    </>
  );
}
