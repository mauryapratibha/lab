import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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

  // ✅ API Base URL from env
  const API_BASE_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}Customer/GetUserAddressByUserId/${userId}`)
      .then((res) => {
        setAddressList(res.data || []);
        if (res.data?.length > 0) setSelectedAddressId(res.data[0].id);
      })
      .catch(() => toast.error("Failed to load address"));
  }, [userId, API_BASE_URL]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}MasterAPI/GetCartByUserId?userId=${userId}`)
      .then((res) => setCartData(res.data?.data?.[0] || { itemsJson: "[]" }))
      .catch(() => setCartData({ itemsJson: "[]" }));
  }, [userId, API_BASE_URL]);

  const isMedicineOrder = useMemo(() => {
    if (!cartData?.itemsJson) return false;
    try {
      const items = JSON.parse(cartData.itemsJson);
      if (!Array.isArray(items)) return false;
      return items.some((item) => item.ItemType === "Medicine");
    } catch {
      return false;
    }
  }, [cartData]);

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) return toast.error("Please select address");
    if (!cartData) return toast.error("Cart empty");

    if (!isMedicineOrder) {
      if (!deliveryDate) return toast.error("Select delivery date");
      if (!deliveryTime) return toast.error("Select delivery time");
    }

    if (selectedMethod?.paymenName === "Wallet" && walletBalance < payableAmount) {
      return toast.error("Wallet balance low");
    }

    setIsProcessing(true);

    const payload = {
      userId,
      cartId: cartData.cartId,
      orderNumber: "ORD" + Date.now(),
      orderStatus: 1,
      paymentStatus: 1,
      paymentMethod: selectedMethod?.id || 1,
      subTotal: Number(totalAmount),
      discountAmount: Number(totalDiscount),
      userAddressId: selectedAddressId,
      finalAmount: Number(payableAmount),
      deliveryDate: isMedicineOrder ? null : deliveryDate,
      deliveryTime: isMedicineOrder ? null : deliveryTime,
    };

    try {
      console.log("📦 FINAL ORDER PAYLOAD");
      console.table(payload);

      const res = await axios.post(`${API_BASE_URL}Order/CreateOrder`, payload);
      console.log("✅ ORDER RESPONSE", res.data);

      toast.success("Order placed successfully");
      onClose();
    } catch (err) {
      console.error("❌ ORDER ERROR", err.response?.data || err);
      toast.error("Order failed");
    } finally {
      setIsProcessing(false);
    }
  };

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
      <ToastContainer position="bottom-right" autoClose={3000} />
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