import React, { useEffect, useState } from "react";
import { fetchMedicineByCategory } from "../../services/HomePage/MedicineByCategoryApi";

export default function MedicineByCategory({ categoryId, onClose }) {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => setOpen(true), 50);
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMedicineByCategory(categoryId);
        setMedicines(data);
      } catch (e) {
        setError("Failed to load medicines");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [categoryId]);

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
          width: "420px",
          maxWidth: "90%",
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
          <h5 className="fw-bold m-0">Medicines</h5>
          <button className="btn btn-sm btn-outline-danger" onClick={closePanel}>
            X
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-danger"></div>
          </div>
        ) : error ? (
          <h4 className="text-center text-danger py-5">{error}</h4>
        ) : medicines.length === 0 ? (
          <p className="text-center py-5 text-muted">No medicines found.</p>
        ) : (
          <div className="p-3">
            {medicines.map((med) => (
              <div key={med.id} className="card mb-3 shadow-sm border-0">
                <div className="row g-0 align-items-center">
                  <div className="col-4">
                    <img
                      src={
                        med.image
                          ? `https://www.online-tech.in/${med.image}`
                          : "https://placehold.co/200x120"
                      }
                      className="img-fluid ms-1"
                      style={{ height: "100px", width: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-8">
                    <div className="card-body py-2">
                      <h6 className="fw-bold text-truncate">{med.name}</h6>

                      {med.saltName && (
                        <div className="small text-muted">Salt: {med.saltName}</div>
                      )}

                      {med.strength && (
                        <div className="small text-muted">Strength: {med.strength}</div>
                      )}

                      {med.isPrescription !== undefined && (
                        <div className="small text-muted">
                          {med.isPrescription ? "Prescription Required" : "OTC"}
                        </div>
                      )}

                      {med.description && (
                        <div
                          className="small text-truncate"
                          title={med.description}
                        >
                          {med.description}
                        </div>
                      )}

                      <button className="btn btn-sm btn-danger mt-2">
                        Add to Cart
                      </button>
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
