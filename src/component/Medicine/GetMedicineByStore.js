import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useCart } from "../../context/CartContext";
import { FaStar } from "react-icons/fa";

import { fetchMedicinesByStore } from "../../services/Medicine/GetMedicineByStore";
import { fetchMedicineStoresData } from "../../services/Medicine/MedicineStore";

export default function GetMedicineByStore() {
  const { companyId } = useParams();
  const storeId = Number(companyId);

  const [store, setStore] = useState(null);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    if (!storeId) {
      setError("Store ID not found");
      setLoading(false);
      return;
    }

    const loadData = async () => {
      try {
        const stores = await fetchMedicineStoresData();
        const selectedStore = stores.find((s) => Number(s.id) === storeId);
        setStore(selectedStore || null);

        const data = await fetchMedicinesByStore(storeId);
        setMedicines(Array.isArray(data) ? data : []);
      } catch {
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [storeId]);

  if (loading)
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-danger" />
      </div>
    );

  if (error)
    return (
      <div className="alert alert-danger text-center fw-semibold mt-4">
        {error}
      </div>
    );

  return (
    <div className="container py-4">
      <div className="row g-4 mb-5 align-items-start">
        <div className="col-lg-5">
          <div className="border rounded shadow-sm p-3 bg-white text-center mb-3">
            <img
              src={store?.image || "https://placehold.co/400x350"}
              alt={store?.name}
              className="img-fluid rounded"
              style={{ width: "100%", height: "350px", objectFit: "contain" }}
            />
          </div>
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={store?.image || "https://placehold.co/70x70"}
                className="rounded border"
                style={{
                  width: "70px",
                  height: "70px",
                  cursor: "pointer",
                  objectFit: "contain",
                }}
              />
            ))}
          </div>
        </div>

        <div className="col-lg-7">
          <h2 className="fw-bold mb-2">{store?.name || "Medical Store"}</h2>
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="badge bg-success px-2 py-1">
              4.2 <FaStar size={12} />
            </span>
            <span className="text-primary small">2,100 Ratings | 1,800 Reviews</span>
          </div>
          <p className="text-muted mb-3">{store?.address || "Store Address"}</p>

          <h4 className="text-danger fw-bold mb-2">Starting at ₹{medicines[0]?.salePrice ?? 199}</h4>
          <div className="text-muted mb-3 small">Inclusive of all taxes</div>

          <div className="d-flex gap-2 mb-4 flex-wrap">
            <button className="btn btn-warning fw-semibold px-4 shadow-sm">Add to Cart</button>
            <button className="btn btn-danger fw-semibold px-4 shadow-sm">Buy Now</button>
          </div>

          <ul className="list-unstyled text-muted small">
            <li>✔ Certified Medical Store</li>
            <li>✔ Free Home Delivery</li>
            <li>✔ 24x7 Customer Support</li>
          </ul>
        </div>
      </div>

      {/* ================= AVAILABLE MEDICINES ================= */}
      <h4 className="fw-bold text-danger text-center mb-4">Available Medicines</h4>
      <div className="row g-4">
        {medicines.map((med) => (
          <div key={med.id} className="col-6 col-md-4 col-lg-3">
            <div
              className="card border-0 shadow-sm h-100 text-center position-relative overflow-hidden"
              style={{ borderRadius: "12px", cursor: "pointer", transition: "transform 0.3s" }}
            >
              {/* IMAGE */}
              <Link to={`/medicinedetails/${med.id}`} className="p-2 d-block">
                <img
                  src={med.image || "https://placehold.co/300x200"}
                  alt={med.product}
                  className="img-fluid rounded"
                  style={{ height: "160px", objectFit: "contain", transition: "transform 0.3s" }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </Link>

              <div className="card-body p-3">
                <h6 className="fw-semibold mb-1" style={{ fontSize: "14px", minHeight: "40px" }}>
                  {med.product}
                </h6>
                <div className="d-flex justify-content-center align-items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      size={12}
                      color={i < 4 ? "#ffc107" : "#e4e5e9"}
                    />
                  ))}
                  <small className="text-muted ms-2">2100 Reviews</small>
                </div>
                <div className="fw-bold fs-6 text-dark mb-2">
                  ₹{med.salePrice}
                  {med.mrpPrice && (
                    <small className="text-muted text-decoration-line-through ms-2">
                      ₹{med.mrpPrice}
                    </small>
                  )}
                </div>
                <button
                  className="btn btn-danger w-100 fw-semibold rounded"
                  onClick={() =>
                    addToCart({
                      medicineId: med.id,
                      medicineName: med.product,
                      medicinePrice: med.salePrice,
                      labId: storeId,
                    })
                  }
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
