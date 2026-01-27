// src/component/Navbar/Navbar.js
import React from "react";
import CartButton from "./CartButton";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  // Example: hardcoded product, ya props/pass karke dynamic kar sakte ho
  const product = { id: 1, title: "Test Product", price: 100, categoryId: 2 };

  return (
    <nav className="navbar navbar-light bg-light px-3">
      <span className="navbar-brand">My App</span>
      <div className="d-flex align-items-center">
        <CartButton product={product} />
        {totalItems > 0 && (
          <span className="badge bg-danger ms-2">{totalItems}</span>
        )}
      </div>
    </nav>
  );
}
