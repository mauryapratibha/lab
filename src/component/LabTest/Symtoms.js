import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { fetchSymptoms } from "../../services/LabTestApi/symptomsApi";
import TestSynonyms from "./TestSynonyms";

export default function LabSymptoms() {
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchSymptoms();
        setSymptoms(data);
      } catch (err) {
        setError(err.message || "Failed to load symptoms");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading)
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-info" role="status"></div>
        <p className="mt-3 fw-medium">Loading symptoms...</p>
      </div>
    );

  if (error)
    return (
      <div className="text-danger text-center py-5 fw-medium">{error}</div>
    );

  return (
    <div className="container py-5">
      <h4 className="text-center text-danger mb-5 fw-bold">
        Explore Tests by Health Concern
      </h4>

      <div className="row g-4 justify-content-center">
        {symptoms.length === 0 ? (
          <div className="text-center text-muted">No symptoms found.</div>
        ) : (
          symptoms.map((item) => (
            <div
              key={item.id}
              className="col-6 col-sm-4 col-md-3 col-lg-2 d-flex justify-content-center"
            >
              <div
                className="glass-card text-center p-3"
                onClick={() => {
                  setSelectedId(item.id);
                  setShowPopup(true);
                }}
              >
                <div className="image-wrapper mb-2">
                  <img
                    src={`${process.env.REACT_APP_API_URL.replace(
                      /api\/?$/,
                      ""
                    )}SymptomsImage/${item.symptoms_Image}`}
                    alt={item.name}
                  />
                </div>
                <div className="card-text fw-semibold text-truncate">
                  {item.name}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* POPUP */}
      {showPopup && (
        <TestSynonyms testId={selectedId} onClose={() => setShowPopup(false)} />
      )}

      {/* Custom CSS */}
      <style>
        {`
          h2.text-gradient {
            background: linear-gradient(90deg, #ff6ec4, #7873f5);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .glass-card {
            width: 130px;
            border-radius: 20px;
            backdrop-filter: blur(10px);
            background: rgba(255, 255, 255, 0.15);
            border: 1px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 8px 20px rgba(0,0,0,0.12);
            cursor: pointer;
            transition: all 0.4s ease;
          }

          .glass-card:hover {
            transform: translateY(-10px) scale(1.05);
            box-shadow: 0 15px 30px rgba(0,0,0,0.2);
          }

          .glass-card .image-wrapper {
            width: 70px;
            height: 70px;
            margin: 0 auto;
            border-radius: 50%;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 15px rgba(158, 13, 13, 0.4);
            transition: all 0.4s ease;
          }

          .glass-card:hover .image-wrapper {
            box-shadow: 0 0 25px rgba(255, 110, 196, 0.6);
          }

          .glass-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .card-text {
            font-size: 0.9rem;
          }
        `}
      </style>
    </div>
  );
}
