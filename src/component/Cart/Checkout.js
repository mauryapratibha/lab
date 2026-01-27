import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

export default function CheckoutModal({
  totalAmount,
  totalDiscount,
  selectedMethod,
  walletBalance,
  userId,
  onClose,
}) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [addressList, setAddressList] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [cartData, setCartData] = useState(null);

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");

  const payableAmount = Number(totalAmount || 0) - Number(totalDiscount || 0);

  /* ---------------- FETCH ADDRESS ---------------- */
  useEffect(() => {
    axios
      .get(
        `https://online-tech.in/api/Customer/GetUserAddressByUserId/${userId}`
      )
      .then((res) => {
        setAddressList(res.data || []);
        if (res.data?.length > 0) setSelectedAddressId(res.data[0].id);
      })
      .catch(() => alert("Failed to load address"));
  }, [userId]);

  /* ---------------- FETCH CART ---------------- */
  useEffect(() => {
    axios
      .get(
        `https://online-tech.in/api/MasterAPI/GetCartByUserId?userId=${userId}`
      )
      .then((res) => setCartData(res.data?.data?.[0] || null))
      .catch(() => alert("Failed to load cart"));
  }, [userId]);

  /* ---------------- CHECK MEDICINE ---------------- */
  const isMedicineOrder = useMemo(() => {
    if (!cartData?.itemsJson) return false;

    try {
      const items = JSON.parse(cartData.itemsJson);
      return items.some((item) => item.ItemType === "Medicine");
    } catch {
      return false;
    }
  }, [cartData]);

  /* ---------------- PLACE ORDER ---------------- */
  const handlePlaceOrder = async () => {
    if (!selectedAddressId) return alert("Please select address");
    if (!cartData) return alert("Cart empty");

    // ❌ Date Time validation ONLY if NOT medicine
    if (!isMedicineOrder) {
      if (!deliveryDate) return alert("Select delivery date");
      if (!deliveryTime) return alert("Select delivery time");
    }

    if (
      selectedMethod?.paymenName === "Wallet" &&
      walletBalance < payableAmount
    ) {
      return alert("Wallet balance low");
    }

    setIsProcessing(true);

    const payload = {
      userId,
      cartId: cartData.cartId,
      orderNumber: "ORD" + Date.now(),
      orderStatus: 1,
      paymentStatus: 1,
      paymentMethod: selectedMethod?.paymentMethodId || 1,
      subTotal: Number(totalAmount),
      discountAmount: Number(totalDiscount),
      userAddressId: selectedAddressId,
      finalAmount: Number(payableAmount),

      // ✅ MEDICINE = NULL
      deliveryDate: isMedicineOrder ? null : deliveryDate,
      deliveryTime: isMedicineOrder ? null : deliveryTime,
    };

    try {
      console.log("📦 FINAL ORDER PAYLOAD");
      console.table(payload);

      const res = await axios.post(
        "https://online-tech.in/api/Order/CreateOrder",
        payload
      );

      console.log("✅ ORDER RESPONSE", res.data);

      alert("Order placed successfully");
      onClose();
    } catch (err) {
      console.error("❌ ORDER ERROR", err.response?.data || err);
      alert("Order failed");
    } finally {
      setIsProcessing(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: 20,
          width: "100%",
          maxWidth: 600,
          maxHeight: "80vh",
          overflowY: "auto",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            border: "none",
            background: "none",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          ❌
        </button>

        <h5>Checkout</h5>

        {/* Address */}
        <label className="form-label">Select Address</label>
        <select
          className="form-select mb-3"
          value={selectedAddressId}
          onChange={(e) => setSelectedAddressId(e.target.value)}
        >
          <option value="">-- Select Address --</option>
          {addressList.map((addr) => (
            <option key={addr.id} value={addr.id}>
              {addr.faltHousNumber}, {addr.street}
            </option>
          ))}
        </select>

        {/* Date Time ONLY IF NOT MEDICINE */}
        {!isMedicineOrder && (
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Delivery Date</label>
              <input
                type="date"
                className="form-control"
                min={new Date().toISOString().split("T")[0]}
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Delivery Time</label>
              <input
                type="time"
                className="form-control"
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
              />
            </div>
          </div>
        )}

        {isMedicineOrder && (
          <p className="text-muted">
            ℹ️ Medicine order ke liye date & time required nahi hai
          </p>
        )}

        {/* Summary */}
        <p>Total: ₹{totalAmount}</p>
        <p>Discount: ₹{totalDiscount}</p>
        <p>
          <strong>Payable: ₹{payableAmount}</strong>
        </p>

        <button
          className="btn btn-success w-100"
          disabled={isProcessing}
          onClick={handlePlaceOrder}
        >
          {isProcessing ? "Placing Order..." : `Pay ₹${payableAmount}`}
        </button>
      </div>
    </div>
  );
}
