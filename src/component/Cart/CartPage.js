import React, { useEffect, useState } from "react";
import GetCartDetails from "./GetTestDetails";
import PaymentMethod from "./PaymentMethod";
import { getCartByUserId } from "../../services/Cart/CartPage";

import Slots from "./Slots"; // ✅ import Slots

export default function CartPageDrawer({ onClose }) {
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const userId = JSON.parse(localStorage.getItem("medarphaUser") || "{}")?.userId;

  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) return;

      const items = await getCartByUserId(userId);
      const safeItems = items || [];
      setCartItems(safeItems);

      const total = safeItems.reduce((sum, i) => sum + Number(i.totalPrice || 0), 0);
      setTotalAmount(total);
    };

    fetchCart();
  }, [userId]);

  return (
    <>
      {/* Overlay */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        style={{ zIndex: 1040 }}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="position-fixed top-0 end-0 bg-white shadow-lg p-4 overflow-auto"
        style={{
          width: "30vw",
          maxWidth: "450px",
          height: "100vh",
          zIndex: 1051,
          animation: "slideIn 0.4s ease forwards",
        }}
      >
        <button
          className="btn-close position-absolute top-0 end-0 m-3"
          onClick={onClose}
          style={{ zIndex: 2000 }}
        />

        {/* ✅ SLOTS COMPONENT */}
        <div className="mb-4">
          <Slots />
        </div>

        {/* CART DETAILS */}
        <div className="mb-4">
          <GetCartDetails cartItems={cartItems} />
        </div>

        {/* PAYMENT */}
        <div className="mt-3">
          <PaymentMethod totalAmount={totalAmount} totalDiscount={0} cartItems={cartItems} />
        </div>
      </div>
    </>
  );
}
