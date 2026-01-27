import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaShoppingBag } from "react-icons/fa";
import OrderDetails from "./OrderDetails";
import { fetchOrders } from "../../../services/Profile/Order/Order"; 

export default function MyOrders() {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const userId = user?.id || user?.UserId || user?.userId;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  useEffect(() => {
    if (!userId) return;

    const loadOrders = async () => {
      setLoading(true);
      const res = await fetchOrders(userId);

      if (res.ok) {
        if (res.data.length > 0) setOrders(res.data);
        else toast.info("No orders found!");
      } else {
        toast.error(res.error);
      }

      setLoading(false);
    };

    loadOrders();
  }, [userId]);

  const placeholderImage = "/placeholder.png"; // Make sure this exists in public folder

  return (
    <div className="container py-4 fade-in">
      <h4 className="fw-bold text-danger mb-4 d-flex align-items-center">
        <FaShoppingBag className="me-2" /> My Orders
      </h4>

      {loading ? (
        <p className="text-center">Loading orders...</p>
      ) : orders.length > 0 ? (
        <div className="d-flex flex-column gap-3">
          {orders.map((order) => (
            <div
              key={order.orderId}
              className="d-flex align-items-center p-3 border rounded shadow-sm hover-row flex-wrap"
            >
              {/* Left: Clickable Image + Order Info */}
              <div className="d-flex align-items-center gap-3 flex-grow-1">
                <img
                  src={placeholderImage}
                  alt="Product"
                  className="rounded hover-cursor"
                  style={{ width: 80, height: 80, objectFit: "cover" }}
                  onClick={() => {
                    setSelectedOrderId(order.orderId);
                    setOpenDrawer(true);
                  }}
                  onError={(e) => (e.target.src = "https://via.placeholder.com/80")}
                />
                <div>
                  <h6 className="mb-1">ProductId #: {order.orderId}</h6>
                  <p className="mb-1"><strong>Date:</strong> {order.orderDate}</p>
                  <p className="mb-1"><strong>Total Amount:</strong> ₹{order.finalAmount}</p>
                  <p className="mb-1"><strong>Total Items:</strong> {order.totalQuantity || 0}</p>
                  <p className="mb-1"><strong>Status:</strong> {order.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted">No Orders Found</p>
      )}

      {/* Drawer / Details */}
      {openDrawer && (
        <OrderDetails
          orderId={selectedOrderId}
          onClose={() => setOpenDrawer(false)}
        />
      )}

      <style>
        {`
          .hover-row {
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .hover-row:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          }
          .hover-cursor {
            cursor: pointer;
          }
        `}
      </style>
    </div>
  );
}
