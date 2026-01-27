import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchMedicineStoresData } from "../../services/Medicine/MedicineStore";
import { FaStore } from "react-icons/fa";

export default function CommonHealthIssue() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const loadStores = async () => {
      try {
        const data = await fetchMedicineStoresData();
        setStores(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("❌ Failed to fetch stores:", err);
      }
    };
    loadStores();
  }, []);

  if (stores.length === 0)
    return (
      <div className="text-center py-5 text-muted">
        <FaStore size={50} className="mb-3 opacity-50" />
        <p className="fs-5">No medicine stores found</p>
      </div>
    );

  return (
    <div className="container py-4">
      <h3 className="fw-bold text-danger d-flex align-items-center gap-2 mb-4 text-center">
        <FaStore /> Medicine Stores
      </h3>

      <div className="row g-4 justify-content-center">
        {stores.map((store) => (
          <div
            key={store.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
          >
            <div
              className="card shadow-sm border-0 text-center"
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                width: "100%",
                maxWidth: "280px",
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 24px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0,0,0,0.1)";
              }}
            >
              {/* STORE IMAGE */}
              <Link to={`/get-medicine-by-store/${store.id}`}>
                <div
                  style={{
                    height: "180px",
                    background: "#f8f9fa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "12px",
                  }}
                >
                  <img
                    src={store.image}
                    alt={store.name}
                    onError={(e) =>
                      (e.target.src =
                        "https://placehold.co/300x200?text=No+Image")
                    }
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
              </Link>

              {/* STORE INFO */}
              <div className="card-body">
                <h6 className="fw-semibold text-dark text-truncate">
                  {store.name || "Unnamed Store"}
                </h6>

                {store.phone && (
                  <p className="text-muted small mb-2">{store.phone}</p>
                )}

                {store.address && (
                  <p
                    className="text-muted small mb-2"
                    style={{
                      maxHeight: "40px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {store.address}
                  </p>
                )}

                <Link
                  to={`/get-medicine-by-store/${store.id}`}
                  className="btn btn-danger btn-sm rounded w-100 fw-semibold"
                >
                  View Store
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
