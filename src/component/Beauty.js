import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Labtest.css";

export default function AllCategories() {
  const goToHome = () => (window.location.href = "/");

  const bloodTests = [
    "Complete Blood Count (CBC)",
    "Liver Function Test (LFT)",
    "Kidney Function Test (KFT)",
    "Thyroid Profile (T3, T4, TSH)",
    "Blood Sugar (Fasting/PP)",
    "Lipid Profile",
    "Vitamin D Test",
    "Calcium Test",
    "Urine Routine & Microscopy",
    "HbA1c (Glycated Hemoglobin)",
  ];

  const categoryCards = [
    {
      name: "Complete Blood Count (CBC)",
      desc: "Checks overall health and detects a wide range of disorders.",
      img: "https://cdn-icons-png.flaticon.com/512/2966/2966485.png",
    },
    {
      name: "Liver Function Test (LFT)",
      desc: "Assesses liver enzymes and overall liver function.",
      img: "https://cdn-icons-png.flaticon.com/512/4225/4225973.png",
    },
    {
      name: "Kidney Function Test (KFT)",
      desc: "Analyzes kidney performance using urea & creatinine levels.",
      img: "https://cdn-icons-png.flaticon.com/512/4697/4697431.png",
    },
    {
      name: "Thyroid Profile (T3, T4, TSH)",
      desc: "Measures thyroid hormones to detect imbalance.",
      img: "https://cdn-icons-png.flaticon.com/512/6686/6686538.png",
    },
    {
      name: "Blood Sugar (Fasting/PP)",
      desc: "Determines glucose levels in your blood.",
      img: "https://cdn-icons-png.flaticon.com/512/3203/3203071.png",
    },
    {
      name: "Lipid Profile",
      desc: "Measures cholesterol and triglycerides for heart health.",
      img: "https://cdn-icons-png.flaticon.com/512/3209/3209072.png",
    },
    {
      name: "Vitamin D Test",
      desc: "Checks Vitamin D levels for bone and immune health.",
      img: "https://cdn-icons-png.flaticon.com/512/3791/3791416.png",
    },
    {
      name: "Calcium Test",
      desc: "Determines calcium levels in blood.",
      img: "https://cdn-icons-png.flaticon.com/512/3629/3629468.png",
    },
    {
      name: "Urine Routine & Microscopy",
      desc: "Analyzes urine for kidney and urinary tract conditions.",
      img: "https://cdn-icons-png.flaticon.com/512/10625/10625933.png",
    },
    {
      name: "HbA1c (Glycated Hemoglobin)",
      desc: "Measures average blood sugar levels over the past 3 months.",
      img: "https://cdn-icons-png.flaticon.com/512/3209/3209082.png",
    },
  ];

  const [selectedTests, setSelectedTests] = useState([]);

  const handleCheckboxChange = (test) => {
    if (selectedTests.includes(test)) {
      setSelectedTests(selectedTests.filter((item) => item !== test));
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const filteredCards =
    selectedTests.length === 0
      ? categoryCards
      : categoryCards.filter((card) => selectedTests.includes(card.name));

  return (
    <div
      className="container-fluid py-4"
      style={{
        minHeight: "100vh",
        background: "#ffffff", // ✅ Full white background
      }}
    >
      {/* Breadcrumb */}
      <div className="breadcrumb mb-4">
        <span
          className="text-primary"
          style={{ cursor: "pointer" }}
          onClick={goToHome}
        >
          Home
        </span>
        <i className="bi bi-chevron-right text-secondary mx-2"></i>
        <span className="text-dark">All Categories</span>
      </div>

      <div className="row">
        {/* Left Side */}
        <div className="col-lg-3 col-md-5 col-12 mb-4">
          <div className="card shadow-sm border-0 rounded-4 h-75 left-card">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3 text-danger">
                🧪 Blood Test Categories
              </h5>
              <div className="list-group scrollable-list">
                {bloodTests.map((test, index) => {
                  const isSelected = selectedTests.includes(test);
                  return (
                    <label
                      key={index}
                      className={`list-group-item d-flex align-items-center ${
                        isSelected ? "bg-danger text-white" : ""
                      }`}
                      style={{ cursor: "pointer" }}
                    >
                      <input
                        type="checkbox"
                        className="form-check-input me-2"
                        checked={isSelected}
                        onChange={() => handleCheckboxChange(test)}
                      />
                      {test}
                    </label>
                  );
                })}
              </div>

              {selectedTests.length > 0 && (
                <div className="mt-4 alert py-2 selected-summary bg-danger text-white">
                  <strong>Selected Tests:</strong>
                  <ul className="mb-0 ps-3">
                    {selectedTests.map((test, i) => (
                      <li key={i}>{test}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="col-lg-9 col-md-7 col-12 mb-4">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3 text-danger">
                Category Details
              </h5>

              <div className="row justify-content-center">
                {filteredCards.length > 0 ? (
                  filteredCards.map((card, index) => (
                    <div
                      key={index}
                      className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4"
                    >
                      <div
                        className="card h-100 border-0 rounded-4 shadow-sm"
                        style={{
                          height: "160px",
                          transition: "0.4s",
                        }}
                      >
                        <div className="p-2 pb-0">
                          <img
                            src={card.img}
                            alt={card.name}
                            className="w-100"
                            style={{
                              height: "70px",
                              objectFit: "contain",
                              borderRadius: "12px",
                              backgroundColor: "#fff",
                              marginTop: "0px",
                            }}
                          />
                        </div>
                        <div className="card-body p-2 d-flex flex-column justify-content-between">
                          <h6
                            className="card-title fw-bold text-center mb-1"
                            style={{ fontSize: "0.85rem" }}
                          >
                            {card.name}
                          </h6>
                          <p
                            className="card-text text-muted text-center mb-1"
                            style={{ fontSize: "0.7rem" }}
                          >
                            {card.desc}
                          </p>
                          <div className="text-center">
                            <button
                              className="btn btn-outline-primary btn-sm rounded-pill px-3 py-0"
                              style={{ fontSize: "0.7rem" }}
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted text-center">
                    No categories match your selection.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
