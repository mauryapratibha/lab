import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useCart } from "../../context/CartContext";
import TestSynonyms from "./TestSynonyms";
import TestRating from "./TestRating";
import { FaTimes, FaFlask } from "react-icons/fa";

export default function TestDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_BASE = process.env.REACT_APP_API_URL;

  useEffect(() => {
    const fetchTestDetails = async () => {
      try {
        const res = await axios.get(
          `${API_BASE}MasterAPI/TestMasterByTestId?TestId=${id}`
        );

        if (Array.isArray(res.data) && res.data.length > 0) {
          setTest(res.data[0]);
        }
      } catch (err) {
        console.error("API Error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestDetails();
  }, [id, API_BASE]);

  if (loading) return null;
  if (!test) return null;

  // ✅ Cart-safe object
  const productForCart = {
    testID: test.testID,
    testName: test.testName,
    testPrice: test.testPrice,
    labId: test.labId,
  };

  return (
    <>
      {/* BACKDROP */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.4)",
          zIndex: 1040,
        }}
      />

      {/* RIGHT SLIDER */}
      <div
        className="bg-white shadow-lg"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100%",
          width: "100%",
          maxWidth: "420px",
          zIndex: 1050,
          overflowY: "auto",
        }}
      >
        {/* HEADER */}
        <div className="border-bottom p-3 d-flex align-items-center justify-content-between">
          <h6 className="mb-0 fw-bold">Test Details</h6>
          <FaTimes
            size={18}
            style={{ cursor: "pointer" }}
            onClick={() => window.history.back()}
          />
        </div>

        {/* BODY */}
        <div className="p-3">
          {/* TEST INFO */}
          <div className="d-flex align-items-start gap-3 mb-3">
            <div
              className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 42, height: 42 }}
            >
              <FaFlask />
            </div>

            <div>
              <h6 className="fw-bold mb-1">{test.testName}</h6>
              <small className="text-muted">
                Report within {test.reportTime || "24 hrs"}
              </small>
            </div>
          </div>

          {/* PRICE BOX */}
          <div className="border rounded p-3 mb-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-bold fs-5 text-danger">
                  ₹{test.testPrice}
                </div>
                {test.mrpPrice && (
                  <small className="text-muted text-decoration-line-through">
                    ₹{test.mrpPrice}
                  </small>
                )}
              </div>

              <button
                className="btn btn-danger fw-bold"
                onClick={() => addToCart(productForCart)}
              >
                Add to Cart
              </button>
            </div>
          </div>

          {/* RATINGS */}
          <div className="mb-4">
            <TestRating testId={id} />
          </div>


          {/* DESCRIPTION */}
          {test.description && (
            <div className="mb-4">
              <h6 className="fw-bold">About Test</h6>
              <p className="text-muted small">{test.description}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
