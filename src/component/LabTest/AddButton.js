// src/component/LabTest/AddButton.js
import React from "react";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";

export default function AddButton({ product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.testName || product.title} added to cart! 🛒`, {
      autoClose: 1200,
    });
  };

  return (
    <button
      className="btn btn-danger btn-sm w-100 rounded-pill fw-semibold"
      onClick={handleAdd}
    >
      Add to Cart
    </button>
  );
}
