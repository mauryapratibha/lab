import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaTrash } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

export default function GetCartDetails() {
  const [cartId, setCartId] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ API Base URL from env
  const API_BASE_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    fetchCart();
  }, []);

  /* ================= FETCH CART ================= */
  const fetchCart = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
      if (!user?.userId) {
        setItems([]);
        setCartId(null);
        return;
      }

      // ✅ Using env URL
      const res = await axios.get(
        `${API_BASE_URL}MasterAPI/GetCartByUserId?userId=${user.userId}`
      );

      const cart = res?.data?.data?.[0];

      if (!cart) {
        setItems([]);
        setCartId(null);
        return;
      }

      setCartId(cart.cartId);

      // itemsJson parse
      const parsedItems = JSON.parse(cart.itemsJson || "[]");
      setItems(parsedItems);

    } catch (err) {
      console.error("Fetch cart error:", err);
      setItems([]);
      setCartId(null);
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ITEM ================= */
  const handleDeleteItem = async (productId) => {
    if (!cartId) {
      toast.error("Invalid cart");
      return;
    }

    try {
      // Remove item by sending Quantity: -1 to AddToCart API
      const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");

      const payload = {
        userId: user.userId,
        productId: productId,
        categoryId: 1, //  optional, adjust according to your product
        totalQuantity: -1, //  Remove item
        price: 0,
        discount: 0,
        coupon: "",
        storeId: 0, // optional if not needed
      };

      // ✅ Using env URL
      const res = await axios.post(
        `${API_BASE_URL}MasterAPI/AddToCart`,
        payload
      );

      console.log("Item removed response:", res.data);
      toast.success("Item removed from cart");

      // Refresh cart
      fetchCart();
    } catch (err) {
      console.error("Remove item error:", err.response || err.message);
      toast.error("Failed to remove item");
    }
  };

  if (loading) return <p className="text-center mt-4 fs-4">Loading...</p>;

  return (
    <div className="container mt-3">
      <h4 className="fw-bold mb-3 text-danger border-bottom pb-2">🛒 Your Cart</h4>

      {items.length === 0 && (
        <div className="text-center mt-5">
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-4202238.png"
            alt="Empty cart"
            style={{ width: "200px" }}
          />
          <h5 className="fw-bold mt-3">Your Cart is Empty</h5>
          <p className="text-muted">Add items and they will appear here</p>

          <button className="btn btn-danger px-4 py-2 rounded-3 mt-2">
            🔍 Continue Shopping
          </button>
        </div>
      )}

      {items.length > 0 && (
        <div className="d-flex flex-column gap-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="card p-2 shadow-sm border-0 rounded-3"
              style={{ width: "100%" }}
            >
              <div className="row align-items-center">

                {/* IMAGE PLACEHOLDER */}
                <div className="col-3 text-center">
                  <div
                    className="rounded-3 bg-light"
                    style={{ width: "80px", height: "80px" }}
                  />
                </div>

                {/* DETAILS */}
                <div className="col-6">
                  <h6 className="fw-bold mb-1">Product ID: {item.ProductId}</h6>
                  <p className="small mb-0">
                    <strong>Qty:</strong> {item.TotalQuantity}
                  </p>
                  <p className="small mb-0">
                    <strong>Price:</strong> ₹{item.TotalPrice}
                  </p>
                  <p className="small text-warning mb-0">
                    <strong>Discount:</strong> ₹{item.Discount || 0}
                  </p>
                </div>

                {/* DELETE BUTTON */}
                <div className="col-3 text-end">
                  <button
                    className="btn btn-outline-danger rounded-circle shadow-sm d-flex align-items-center justify-content-center"
                    style={{ width: "38px", height: "38px", padding: 0 }}
                    onClick={() => handleDeleteItem(item.ProductId)}
                  >
                    <FaTrash size={15} />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}