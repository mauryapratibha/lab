import React, { useEffect, useState } from "react";
import { fetchCategories } from "../../services/HomePage/ShopByCategoryApi";
import MedicineByCategory from "./MedicineByCategory"; // import popup
import "bootstrap/dist/css/bootstrap.min.css";

export default function ShopByCategory() {
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await fetchCategories();
      setCategories(data);
    };
    load();
  }, []);

  return (
    <div className="my-4">
      <h4 className="fw-bold text-danger text-center mb-3">Shop By Category</h4>

      <div
        className="d-flex overflow-auto"
        style={{ gap: "10px", padding: "10px 0" }}
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="text-center bg-white"
            style={{ width: "110px", flex: "0 0 auto", cursor: "pointer" }}
            onClick={() => setSelectedCategoryId(cat.id)}
          >
            <img
              src={`https://www.online-tech.in/${cat.catogary_Image}`}
              alt={cat.name}
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
            <p className="mt-2 mb-0 fw-semibold small">{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Open Right Popup when category is clicked */}
      {selectedCategoryId && (
        <MedicineByCategory
          categoryId={selectedCategoryId}
          onClose={() => setSelectedCategoryId(null)}
        />
      )}
    </div>
  );
}
