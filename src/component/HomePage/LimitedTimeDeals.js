import React, { useEffect, useRef, useState } from "react";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";
import { FaHeart, FaRegHeart } from "react-icons/fa";

import product from "../assets/images/product.webp";
import product1 from "../assets/images/product1.webp";
import home4 from "../assets/images/home4.avif";
import home5 from "../assets/images/home5.avif";
import home6 from "../assets/images/home6.avif";

export default function LimitedTimeDeals() {
  const { addToCart, removeFromCart } = useCart();
  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const containerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const products = [
    { id: 1, img: product, title: "Truuth Crepe Bandage", price: 299, discount: 20 },
    { id: 2, img: product1, title: "MuscleBlaze Whey Protein", price: 499, discount: 15 },
    { id: 3, img: home4, title: "Vitamin C Tablets", price: 399, discount: 10 },
    { id: 4, img: home5, title: "Fish Oil Capsules", price: 599, discount: 25 },
    { id: 5, img: home6, title: "Calcium Tablets", price: 899, discount: 30 },
  ];

  // 🌀 Auto slider with seamless infinite scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let scrollAmount = 0;
    const cardWidth = 200 + 12; // width + gap
    const totalWidth = products.length * cardWidth;

    const step = () => {
      if (!isPaused) {
        scrollAmount += 1;
        if (scrollAmount >= totalWidth) scrollAmount = 0;
        container.scrollLeft = scrollAmount;
      }
      requestAnimationFrame(step);
    };

    const frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused, products.length]);

  // Cart functions
  const handleAddToCart = (item) => {
    setQuantities((prev) => ({ ...prev, [item.id]: 1 }));
    addToCart(item);
    toast.success(`${item.title} added to cart! 🛒`, { autoClose: 1200 });
  };
  const handleIncrement = (id, item) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    addToCart(item);
  };
  const handleDecrement = (id) => {
    setQuantities((prev) => {
      const newQty = Math.max((prev[id] || 0) - 1, 0);
      if (newQty === 0) removeFromCart(id);
      return { ...prev, [id]: newQty };
    });
  };

  // Wishlist toggle
  const toggleWishlist = (item) => {
    const isInWishlist = wishlist.includes(item.id);
    if (isInWishlist) {
      setWishlist((prev) => prev.filter((id) => id !== item.id));
      toast.info("Removed from wishlist 💔", { autoClose: 1000 });
    } else {
      setWishlist((prev) => [...prev, item.id]);
      toast.success("Added to wishlist ❤️", { autoClose: 1000 });
    }
  };

  return (
    <div
      className="container-fluid py-4"
      style={{ backgroundColor: "#325440", borderRadius: "10px", position: "relative" }}
    >
      <h4 className="text-white text-center fw-bold mb-3">🔥 Limited Time Deals</h4>

      <div
        ref={containerRef}
        className="d-flex gap-3 overflow-hidden px-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Duplicate products twice for seamless infinite scroll */}
        {[...products, ...products].map((card, index) => {
          const qty = quantities[card.id] || 0;
          const isWishlisted = wishlist.includes(card.id);
          const originalPrice = Math.round(card.price / (1 - card.discount / 100));

          return (
            <div
              key={index}
              className="bg-white rounded shadow-sm text-center p-3 position-relative"
              style={{ flex: "0 0 auto", width: "200px" }}
            >
              <div
                onClick={() => toggleWishlist(card)}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  cursor: "pointer",
                  fontSize: "18px",
                  color: isWishlisted ? "red" : "#aaa",
                }}
              >
                {isWishlisted ? <FaHeart /> : <FaRegHeart />}
              </div>

              <img
                src={card.img}
                alt={card.title}
                className="img-fluid mb-2"
                style={{ height: "120px", objectFit: "contain" }}
              />
              <h6 className="fw-bold mb-1">{card.title}</h6>
              <p className="mb-1 text-success fw-bold">
                ₹{card.price}{" "}
                <span className="text-muted text-decoration-line-through">
                  ₹{originalPrice}
                </span>
              </p>
              <p className="text-danger small mb-2">{card.discount}% OFF</p>

              {qty === 0 ? (
                <button
                  onClick={() => handleAddToCart(card)}
                  className="btn btn-danger btn-sm w-100 rounded-pill fw-semibold"
                >
                  Add +
                </button>
              ) : (
                <div className="d-flex justify-content-between align-items-center bg-light border rounded-pill px-2">
                  <button
                    onClick={() => handleDecrement(card.id)}
                    className="btn btn-sm text-danger fw-bold"
                  >
                    –
                  </button>
                  <span className="fw-bold">{qty}</span>
                  <button
                    onClick={() => handleIncrement(card.id, card)}
                    className="btn btn-sm text-danger fw-bold"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
