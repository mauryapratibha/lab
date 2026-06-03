import React from "react";
import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";
import { useCartActions } from "../../hooks/useCartActions";

export default function MedicineAddToCartButton({ medicine }) {
  const cart = useSelector((state) => state.cart.items || []);
  const { addWithReplaceCheck, removeItem } = useCartActions();

  const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");

  // ✅ SAFE ID (IMPORTANT FIX)
  const medicineId = medicine?.id || medicine?.companyMedicineId;

  const isInCart = cart.some(
    (item) =>
      Number(item.productId) === Number(medicineId) &&
      Number(item.categoryId) === 1
  );

  // ================= BUILD ITEM =================
  const buildItem = () => ({
    productId: medicineId, // ✅ FIXED
    categoryId: 1,
    name: medicine?.product || medicine?.medicineName,
    price: Number(medicine?.salePrice || 0),
    discount: Number(medicine?.discount || 0),
    storeId: medicine?.storeId || 0,
    userId: user?.userId,
  });

  const handleClick = (e) => {
    e.stopPropagation();

    if (!medicineId) {
      console.error("❌ Medicine ID missing", medicine);
      return;
    }

    const item = buildItem();

    console.log("🚀 MEDICINE CART CLICK:", item);

    if (isInCart) {
      console.log("🗑️ REMOVE FROM CART");
      removeItem(item);
    } else {
      console.log("➕ ADD TO CART");
      addWithReplaceCheck(item);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold border transition
        ${
          isInCart
            ? "bg-red-50 text-red-600 border-red-500"
            : "bg-blue-100 text-blue-600 border-blue-500"
        }`}
    >
      <FaShoppingCart size={12} />
      {isInCart ? "Remove" : "Add"}
    </button>
  );
}