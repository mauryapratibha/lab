import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingBag } from "react-icons/fa";

/* ✅ Dummy image fallback */
const DUMMY_IMAGE =
  "https://via.placeholder.com/80x80.png?text=No+Image";

export default function OrderDetailsDrawer({ orderId, onClose }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
  const userId = user?.id || user?.UserId || user?.userId;

  const API_URL = "https://online-tech.in/api/Order/ShowOrder";

  useEffect(() => {
    if (!orderId || !userId) return;

    setLoading(true);

    axios
      .get(`${API_URL}?userId=${userId}&orderId=${orderId}`)
      .then((res) => {
        console.log("ORDER API RESPONSE:", res.data);

        let orderData = res.data?.data;

        // 🛡 array / object safe handling
        if (Array.isArray(orderData)) {
          orderData = orderData[0];
        }

        if (!orderData) {
          setOrder(null);
          return;
        }

        // 🛡 safe itemsJson parse
        let items = [];
        if (orderData.itemsJson) {
          try {
            items = JSON.parse(orderData.itemsJson);
          } catch (err) {
            console.error("itemsJson parse error", err);
          }
        }

        setOrder({
          orderId: orderData.orderId,
          orderNumber: orderData.orderNumber,
          orderDate: orderData.orderDate,
          orderStatus: orderData.status,
          paymentMethod: orderData.paymentMethod,
          subTotal: orderData.subTotal,
          discountAmount: orderData.discountAmount,
          finalAmount: orderData.finalAmount,
          totalQuantity: orderData.totalQuantity,
          items,
        });
      })
      .catch((err) => {
        console.error("Order API error:", err);
        setOrder(null);
      })
      .finally(() => setLoading(false));
  }, [orderId, userId]);

  return (
    <>
      {/* Overlay */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        style={{ zIndex: 1100 }}
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div
        className="position-fixed top-0 end-0 bg-white shadow-lg p-4 overflow-auto"
        style={{
          width: "30vw",
          maxWidth: "450px",
          height: "100vh",
          zIndex: 1200,
          animation: "slideIn 0.4s ease forwards",
        }}
      >
        <button
          className="btn-close position-absolute top-0 end-0 m-3"
          onClick={onClose}
        ></button>

        {loading ? (
          <p className="text-center py-5">Loading order...</p>
        ) : !order ? (
          <p className="text-center py-5">No order found</p>
        ) : (
          <>
            {/* Header */}
            <div className="d-flex align-items-center mb-3">
              <FaShoppingBag className="text-danger me-2 fs-4" />
              <h5 className="fw-bold mb-0">
                Order #{order.orderId}
              </h5>
            </div>

            <span className="badge bg-info mb-3">
              {order.orderStatus}
            </span>

            {/* Order Summary */}
            <div className="card p-3 shadow-sm border-0 mb-3">
              <h6 className="fw-semibold mb-2">Order Summary</h6>
              <p className="mb-1">
                <strong>Order Number:</strong> {order.orderNumber}
              </p>
              <p className="mb-1">
                <strong>Date:</strong> {order.orderDate}
              </p>
              <p className="mb-1">
                <strong>Payment Method:</strong> {order.paymentMethod}
              </p>
              <p className="mb-1">
                <strong>Total Items:</strong>{" "}
                {order.totalQuantity || order.items?.length || 0}
              </p>
              <p className="mb-0">
                <strong>Total Paid:</strong> ₹{order.finalAmount}
              </p>
            </div>

            {/* Items */}
            <div className="card p-3 shadow-sm border-0 mb-3">
              <h6 className="fw-semibold mb-3">Items</h6>

              {order.items?.map((item, index) => (
                <div
                  key={index}
                  className="d-flex border-bottom mb-2 pb-2"
                >
                  <img
                    src={item.ImageUrl || item.image || DUMMY_IMAGE}
                    onError={(e) =>
                      (e.target.src = DUMMY_IMAGE)
                    }
                    width="70"
                    height="70"
                    className="me-3 rounded"
                    alt="product"
                  />

                  <div>
                    <h6 className="mb-1">
                      Product #{item.ProductId}
                    </h6>
                    <p className="mb-1">
                      Qty: {item.Quantity}
                    </p>
                    <p className="text-success fw-bold mb-0">
                      ₹{item.UnitPrice}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Details */}
            <div className="card p-3 shadow-sm border-0">
              <h6 className="fw-semibold mb-3">
                Price Details
              </h6>

              <div className="d-flex justify-content-between mb-1">
                <span>Subtotal</span>
                <span>₹{order.subTotal}</span>
              </div>

              <div className="d-flex justify-content-between mb-1">
                <span>Discount</span>
                <span className="text-success">
                  ₹{order.discountAmount}
                </span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total Paid</span>
                <span className="text-danger">
                  ₹{order.finalAmount}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
