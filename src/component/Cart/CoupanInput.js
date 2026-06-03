import React, { useState } from "react";

export default function CouponInput({ appliedCoupon, onApply, onViewMore }) {
  const [coupon, setCoupon] = useState(appliedCoupon || "");

  const handleApply = () => {
    if (!coupon.trim()) return alert("Please enter a coupon code");
    onApply(coupon.trim());
  };

  return (
    <div className="mb-4">
      {/* Coupon row */}
      <div className="d-flex gap-2 mb-2 align-items-center">
        {/* Display text instead of input */}
        <span
          style={{
            flex: 1,
            padding: "6px 12px",
            border: "1px solid #ced4da",
            borderRadius: "4px",
            backgroundColor: "#f8f9fa",
          }}
        >
          {coupon || "Enter coupon code"}
        </span>

        {/* Clickable Apply text */}
        <span
          style={{ color: "#0d6efd", cursor: "pointer", fontWeight: "500" }}
          onClick={handleApply}
        >
          Apply
        </span>
      </div>

      {/* Divider line */}
      <hr className="my-2" />

      {/* View more coupons */}
      <div className="text-start">
        <span
          className="text-decoration-underline"
          style={{ cursor: "pointer", fontSize: "0.9rem" }}
          onClick={onViewMore}
        >
          View more coupons
        </span>
      </div>
    </div>
  );
}