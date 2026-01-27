import React from "react";
import "./shimmer.css";

export default function Shimmer({ height = "20px", width = "100%" }) {
  return (
    <div
      className="shimmer-effect"
      style={{ height, width }}
    ></div>
  );
}
