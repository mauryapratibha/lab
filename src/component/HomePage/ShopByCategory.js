import React, { useEffect, useState, useRef } from "react";
import { fetchCategories } from "../../services/HomePage/ShopByCategoryApi";
import MedicineByCategory from "./MedicineByCategory";
import "bootstrap/dist/css/bootstrap.min.css";

// ✅ ICONS
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ShopByCategory() {
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  // ✅ SCROLL REF
  const scrollRef = useRef();

  useEffect(() => {
    const load = async () => {
      const data = await fetchCategories();
      setCategories(data);
    };
    load();
  }, []);

  // ✅ SCROLL FUNCTIONS
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -250, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 250, behavior: "smooth" });
  };

  return (
    <div className="relative overflow-hidden px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">
     
  
        <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
   Shop By Category
</h4>

      {/* ✅ LEFT ARROW */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
        bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
        shadow-lg p-2 rounded-full transition duration-300"
      >
        <FaChevronLeft size={16} />
      </button>

      {/* ✅ RIGHT ARROW */}
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
        bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
        shadow-lg p-2 rounded-full transition duration-300"
      >
        <FaChevronRight size={16} />
      </button>

      {/* ✅ SCROLL CONTAINER */}
      {/* ✅ SCROLL CONTAINER */}
<div
  ref={scrollRef}
  className="d-flex justify-content-center overflow-auto"
  style={{
    gap: "14px",
    padding: "10px 40px",
    scrollBehavior: "smooth",
  }}
>
  {categories.map((cat) => (
    <div
      key={cat.id}
      className="text-center bg-white"
      style={{
        width: "110px",
        flex: "0 0 auto",
        cursor: "pointer",
      }}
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
      {/* POPUP */}
      {selectedCategoryId && (
        <MedicineByCategory
          categoryId={selectedCategoryId}
          onClose={() => setSelectedCategoryId(null)}
        />
      )}
    </div>
  );
}