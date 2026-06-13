import React from "react";
import { useSelector } from "react-redux";
import { useCartActions } from "../../hooks/useCartActions";

export default function MedicineAddToCartButton({ medicine }) {
  const cart = useSelector((state) => state.cart.items || []);
  const { addWithReplaceCheck, removeItem } = useCartActions();

  const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");

  const medicineId = medicine?.id || medicine?.companyMedicineId;

  // ✅ CART QTY
  const qty =
    cart.find(
      (item) =>
        Number(item.productId) === Number(medicineId) &&
        Number(item.categoryId) === 1
    )?.quantity || 0;

  const buildItem = () => ({
    productId: medicineId,
    categoryId: 1,
    name: medicine?.product || medicine?.medicineName,
    price: Number(medicine?.salePrice || 0),
    discount: Number(medicine?.discount || 0),
    storeId: medicine?.storeId || 0,
    userId: user?.userId,
  });

  const handleAdd = (e) => {
    e.stopPropagation();

    if (!medicineId) {
      console.error("❌ Medicine ID missing", medicine);
      return;
    }

    addWithReplaceCheck(buildItem());
  };

  const handleRemove = (e) => {
    e.stopPropagation();

    if (!medicineId) {
      console.error("❌ Medicine ID missing", medicine);
      return;
    }

    removeItem(buildItem());
  };

  // ✅ SAME UI AS STORE PAGE
  if (qty > 0) {
    return (
      <div
        className="flex items-center gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleRemove}
          className="w-6 h-6 rounded bg-red-100 text-red-600 font-bold"
        >
          -
        </button>

        <span className="text-sm font-semibold min-w-[20px] text-center">
          {qty}
        </span>

        <button
          onClick={handleAdd}
          className="w-6 h-6 rounded bg-green-100 text-green-600 font-bold"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleAdd}
      className="px-3 py-1 text-xs bg-blue-100 text-blue-600 border border-blue-500 rounded-md font-semibold"
    >
      Add
    </button>
  );
}