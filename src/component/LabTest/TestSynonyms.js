import React, { useEffect, useState } from "react";
import { fetchTestSynonyms } from "../../services/LabTestApi/fetchTestSynonyms";
import { useCart } from "../../context/CartContext"; // ✅ import your cart context

export default function TestSynonyms({ testId, onClose }) {
  const [synonyms, setSynonyms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  const { addToCart } = useCart(); // ✅ get addToCart from context

  useEffect(() => {
    setTimeout(() => setOpen(true), 50);
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchTestSynonyms(testId);
        setSynonyms(data);
      } catch (e) {
        setError("Failed to load test synonyms");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [testId]);

  const closePanel = () => {
    setOpen(false);
    setTimeout(onClose, 300);
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closePanel}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 1040,
        }}
      />

      {/* Right Panel */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: "380px",
          maxWidth: "85%",
          height: "100vh",
          background: "#fff",
          overflowY: "auto",
          boxShadow: "-2px 0 10px rgba(0,0,0,0.2)",
          zIndex: 1050,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
        }}
      >
        <div className="d-flex justify-content-between p-3 border-bottom">
          <h5 className="fw-bold m-0">Test Synonyms</h5>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={closePanel}
          >
            X
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-danger"></div>
          </div>
        ) : error ? (
          <h4 className="text-center text-danger py-5">{error}</h4>
        ) : (
          <div className="p-2">
            {synonyms.map((syn) => (
              <div
                key={syn.id}
                className="card mb-2 shadow-sm border-0"
                style={{ maxWidth: "340px", margin: "0 auto" }}
              >
                <div className="row g-0 align-items-center">
                  <div className="col-4">
                    <img
                      src={
                        syn.testImage
                          ? `https://online-tech.in/TestMasterImage/${syn.testImage}`
                          : "https://placehold.co/200x120"
                      }
                      className="img-fluid"
                      style={{
                        height: "100px",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  <div className="col-8">
                    <div className="card-body py-2">
                      <h6 className="fw-bold text-truncate">
                        {syn.synonymName || syn.testName}
                      </h6>

                      <div className="small text-muted">
                        Sample: {syn.sampleName || "N/A"} | Method:{" "}
                        {syn.methodName || "N/A"}
                      </div>

                      <div className="small text-muted mb-2">
                        Unit: {syn.unitName || "N/A"} | Normal:{" "}
                        {syn.normalRange || "N/A"}
                      </div>

                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-bold text-danger">
                          ₹{syn.testPrice}
                        </span>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() =>
                            addToCart({
                              testID: syn.id,
                              testName: syn.synonymName || syn.testName,
                              testPrice: syn.testPrice,
                              labId: syn.labId, // ✅ important for lab restriction
                            })
                          }
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
