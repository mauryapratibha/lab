import React, { useEffect, useState, useContext } from "react";
import {
  getPaymentMethods,
  getWalletBalance,
  getFamilyMembersByUserId,
  getCartByUserId,
  getUserAddressByUserId,
  placeOrder,
  deleteCart,
} from "../../services/Cart/PaymentMethod";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { format } from "date-fns";
import { SlotContext } from "../../context/SlotContext";
import { useDispatch } from "react-redux";
import { setCart } from "../../Redux/CartSlice";
import { HiUserCircle } from "react-icons/hi";

export default function PaymentMethod({
  totalAmount,
  totalDiscount = 0,
  cartItems = [],
  userId,
}) {
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [walletBalance, setWalletBalance] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const [familyMembers, setFamilyMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showMembers, setShowMembers] = useState(false);

  const { selectedSlot } = useContext(SlotContext);

  const dispatch = useDispatch();

  const finalUserId =
    userId ||
    JSON.parse(localStorage.getItem("medarphaUser") || "{}")?.userId;

  const payableAmount =
    Number(totalAmount || 0) - Number(totalDiscount || 0);

  // ✅ SLOT REQUIRED ONLY FOR TEST & PACKAGE
  const requiresSlot = cartItems.some(
    (item) =>
      Number(item.categoryId) === 2 ||
      Number(item.categoryId) === 3
  );

  /* ================= PAYMENT METHODS ================= */
  useEffect(() => {
    const fetchMethods = async () => {
      try {
        const res = await getPaymentMethods();

        setMethods(res || []);
      } catch {
        setError("Failed to load payment methods");
      } finally {
        setLoading(false);
      }
    };

    fetchMethods();
  }, []);

  /* ================= WALLET BALANCE ================= */
  useEffect(() => {
    const fetchBalance = async () => {
      const methodName =
        selectedMethod?.paymentName ||
        selectedMethod?.paymenName;

      if (methodName === "Wallet") {
        try {
          const balance =
            await getWalletBalance(finalUserId);

          const safeBalance =
            balance?.currentBalance ??
            balance?.balance ??
            balance ??
            0;

          setWalletBalance(Number(safeBalance));
        } catch {
          setWalletBalance(0);
        }
      }
    };

    fetchBalance();
  }, [selectedMethod, finalUserId]);

  /* ================= FAMILY ================= */
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        if (!finalUserId) return;

        const data =
          await getFamilyMembersByUserId(
            finalUserId
          );

        setFamilyMembers(data || []);

        const defaultMember = data.find(
          (m) => m.isDefault
        );

        setSelectedMember(
          defaultMember || data[0]
        );
      } catch (err) {
        console.log("Family error", err);
      }
    };

    fetchMembers();
  }, [finalUserId]);

  /* ================= PLACE ORDER ================= */
  const handlePlaceOrder = async () => {
    const methodName =
      selectedMethod?.paymentName ||
      selectedMethod?.paymenName;

    if (!selectedMethod) {
      return toast.error(
        "Please select payment method"
      );
    }

    if (
      methodName === "Wallet" &&
      walletBalance < payableAmount
    ) {
      return toast.error(
        "Insufficient wallet balance"
      );
    }

    // ✅ SLOT VALIDATION ONLY FOR TEST & PACKAGE
    if (requiresSlot) {
      const isSlotInvalid =
        !selectedSlot ||
        !selectedSlot.date ||
        !selectedSlot.time;

      if (isSlotInvalid) {
        return toast.error(
          "Please select a delivery slot",
          {
            position: "bottom-center",
          }
        );
      }
    }

    setIsProcessing(true);

    try {
      /* ================= CART ================= */
      const cartRes = await getCartByUserId(
        finalUserId
      );

      const cartData = cartRes?.data?.[0];

      if (!cartData) {
        return toast.error("Cart is empty");
      }

      /* ================= ADDRESS ================= */
      const addressRes =
        await getUserAddressByUserId(
          finalUserId
        );

      const selectedAddressId =
        addressRes?.[0]?.id;

      if (!selectedAddressId) {
        return toast.error("No address found");
      }

      /* ================= PAYLOAD ================= */
      const payload = {
        userId: finalUserId,
        cartId: cartData.cartId,
        orderNumber: "ORD" + Date.now(),
        orderStatus: 1,
        paymentStatus: 1,
        paymentMethod:
          selectedMethod?.id || 1,
        subTotal: Number(totalAmount),
        discountAmount: Number(
          totalDiscount
        ),
        userAddressId: selectedAddressId,
        finalAmount: Number(payableAmount),

        // ✅ SLOT ONLY FOR TEST & PACKAGE
        deliveryDate: requiresSlot
          ? selectedSlot?.date || null
          : null,

        deliveryTime: requiresSlot
          ? selectedSlot?.time || null
          : null,
      };

      /* ================= CREATE ORDER ================= */
      await placeOrder(payload);

      toast.success(
        "Order placed successfully"
      );

      /* ================= POPUP NOTIFICATION ================= */
      const oldPopup =
        document.getElementById(
          "firebase-popup"
        );

      if (oldPopup) {
        oldPopup.remove();
      }

      const popup =
        document.createElement("div");

      popup.id = "firebase-popup";

      popup.innerHTML = `
        <div style="
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.55);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999999;
          backdrop-filter: blur(4px);
        ">
          <div style="
            width: 90%;
            max-width: 380px;
            background: linear-gradient(135deg,#16a34a,#22c55e);
            border-radius: 24px;
            padding: 30px 24px;
            text-align: center;
            color: white;
            animation: popupShow 0.35s ease;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            position: relative;
            overflow: hidden;
          ">

            <div style="
              width: 80px;
              height: 80px;
              background: rgba(255,255,255,0.18);
              border-radius: 50%;
              display:flex;
              align-items:center;
              justify-content:center;
              margin: 0 auto 18px;
              font-size: 42px;
            ">
              🎉
            </div>

            <h2 style="
              margin:0;
              font-size:26px;
              font-weight:700;
            ">
              Order Confirmed
            </h2>

            <p style="
              margin-top:14px;
              font-size:15px;
              line-height:1.6;
              color:#f0fdf4;
            ">
              Your order has been placed successfully.
            </p>

            <button id="close-popup-btn" style="
              margin-top:22px;
              background:white;
              color:#16a34a;
              border:none;
              padding:12px 28px;
              border-radius:14px;
              font-size:15px;
              font-weight:600;
              cursor:pointer;
              box-shadow:0 4px 14px rgba(0,0,0,0.15);
            ">
              Continue Shopping
            </button>

          </div>
        </div>

        <style>
          @keyframes popupShow {
            from{
              transform: scale(.7);
              opacity:0;
            }
            to{
              transform: scale(1);
              opacity:1;
            }
          }
        </style>
      `;

      document.body.appendChild(popup);

      setTimeout(() => {
        const closeBtn =
          document.getElementById(
            "close-popup-btn"
          );

        if (closeBtn) {
          closeBtn.onclick = () =>
            popup.remove();
        }
      }, 100);

      setTimeout(() => {
        popup.remove();
      }, 8000);

      /* ================= CLEAR CART ================= */
      dispatch(setCart([]));

      await deleteCart(cartData.cartId);
    } catch (err) {
      console.error(err);

      toast.error(
        err?.response?.data?.message ||
          "Order failed"
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      className="bg-white p-4 rounded-xl shadow"
      onClick={(e) => e.stopPropagation()}
    >
      <ToastContainer />

      {/* ================= FAMILY ================= */}
      {selectedMember && (
        <div className="border rounded-lg p-3 mb-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <HiUserCircle
                size={40}
                className="text-gray-400"
              />

              <div>
                <p className="font-semibold text-sm">
                  {selectedMember.firstName}{" "}
                  {selectedMember.lastName}
                </p>

                <p className="text-xs text-gray-500">
                  {selectedMember.relationName}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                setShowMembers(!showMembers)
              }
              className="text-red-500 border px-3 py-1 rounded-lg text-sm"
            >
              Change
            </button>
          </div>

          {showMembers && (
            <div className="mt-3 space-y-2">
              {familyMembers.map((m) => (
                <div
                  key={m.id}
                  onClick={() => {
                    setSelectedMember(m);
                    setShowMembers(false);
                  }}
                  className="p-2 border rounded-lg cursor-pointer"
                >
                  {m.firstName} {m.lastName}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= SUMMARY ================= */}
      <h4 className="font-semibold mb-2">
        Payment Summary
      </h4>

      <p>Total: ₹{totalAmount}</p>

      <p>Discount: ₹{totalDiscount}</p>

      <p className="font-semibold text-green-600">
        Pay: ₹{payableAmount}
      </p>

      {/* ================= SELECTED SLOT ================= */}
    {/* ================= SELECTED SLOT ================= */}
{selectedSlot && (
  <div className="mt-3 mb-3 border rounded-3 p-3 shadow-sm bg-white">

    {/* TITLE */}
    <h5 className="fw-bold text-dark mb-2">
      Selected Slot
    </h5>

    {/* DATE */}
    <div className="d-flex align-items-center gap-2 mb-2">

      <span className="fw-semibold text-muted">
        Date :
      </span>

      <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
        {selectedSlot?.date
          ? format(
              new Date(selectedSlot.date),
              "dd MMM yyyy"
            )
          : "N/A"}
      </span>

    </div>

    {/* TIME */}
    <div className="d-flex align-items-center gap-2">

      <span className="fw-semibold text-muted">
        Time :
      </span>

      <span className="badge bg-danger px-3 py-2 rounded-pill">
        {selectedSlot?.time || "N/A"}
      </span>

    </div>

  </div>
)}

      {/* ================= PAYMENT METHODS ================= */}
      {!loading && methods.length > 0 && (
        <select
          className="w-full border p-2 rounded-lg mt-2 mb-3"
          value={selectedMethod?.id || ""}
          onChange={(e) =>
            setSelectedMethod(
              methods.find(
                (m) =>
                  m.id === Number(
                    e.target.value
                  )
              )
            )
          }
        >
          <option value="">
            Select Payment Method
          </option>

          {methods.map((m) => (
            <option key={m.id} value={m.id}>
              {m.paymentName ||
                m.paymenName}
            </option>
          ))}
        </select>
      )}

      {/* ================= WALLET ================= */}
      {(selectedMethod?.paymentName ===
        "Wallet" ||
        selectedMethod?.paymenName ===
          "Wallet") && (
        <p className="text-sm mb-2 font-semibold text-blue-600">
          Wallet Balance: ₹
          {walletBalance}
        </p>
      )}

      {/* ================= ERROR ================= */}
      {error && (
        <p className="text-red-500 text-sm mb-2">
          {error}
        </p>
      )}

      {/* ================= BUTTON ================= */}
      <button
        onClick={handlePlaceOrder}
        disabled={isProcessing}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
      >
        {isProcessing
          ? "Placing Order..."
          : `Pay ₹${payableAmount}`}
      </button>
    </div>
  );
}