import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import { useCartActions } from "../../../hooks/useCartActions"; // ✅ ADD

const IMAGE_BASE = "https://online-tech.in/MedicineImage/";

export default function NewBannerDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ HOOK
  const {
    isInCart,
    addWithReplaceCheck,
    removeItem,
    LoginPopupComponent,
  } = useCartActions();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `https://online-tech.in/api/Medicine/GetMedicineByBrand?Id=${id}`
        );
        setProducts(res.data || []);
      } catch (err) {
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [id]);

  if (loading) return <h5 className="text-center mt-4">Loading...</h5>;
  if (!products.length)
    return <h5 className="text-center mt-4">No Products Found</h5>;

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
        Brand {id} Products
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {products.map((p) => {
          const productId = p.id;

          // ✅ CHECK CART (categoryId = 1 for medicine)
          const inCart = isInCart(productId, 1);

          // ✅ BUILD ITEM
          const buildItem = () => ({
            productId: p.id,
            categoryId: 1, // ⚠️ MEDICINE CATEGORY
            productName: p.name,
            price: Number(p.price) || 0,
            discount: 0,
            quantity: 1,
            storeId: 0, // medicines may not need store
          });

          return (
            <div
              key={p.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition flex flex-col p-3"
            >
              <div className="h-24 flex items-center justify-center mb-2">
                <img
                  src={`${IMAGE_BASE}${p.medicineImage}`}
                  alt={p.name}
                  className="h-full object-contain"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/100?text=No+Image";
                  }}
                />
              </div>

              <h4 className="text-sm font-semibold line-clamp-1">
                {p.name}
              </h4>
              <p className="text-xs text-gray-500 line-clamp-1">
                {p.saltName}
              </p>
              <p className="text-xs text-gray-600">{p.strength}</p>

              <p className="text-[11px] text-gray-400 line-clamp-2 mt-1">
                {p.description}
              </p>

              <div className="mt-auto flex items-center justify-between">
                {p.isPrescription && (
                  <span className="text-[10px] text-red-600 font-medium">
                    Prescription Required
                  </span>
                )}

                <button
                  onClick={() =>
                    inCart
                      ? removeItem(buildItem())
                      : addWithReplaceCheck(buildItem())
                  }
                  className={`ml-auto px-2 py-[4px] text-[13px] border rounded transition ${
                    inCart
                      ? "bg-red-100 text-red-700 border-red-600"
                      : "bg-green-100 text-green-700 border-green-600 hover:bg-green-200"
                  }`}
                >
                  {inCart ? "Remove" : "Add"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ✅ LOGIN POPUP */}
      {LoginPopupComponent}
    </div>
  );
}