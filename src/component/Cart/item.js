
import React from "react";
import { FaTrash } from "react-icons/fa";

export default function Item({ item, onRemove }) {
  return (
    <div
      className="card mb-3 border-0 shadow-sm rounded-4"
      style={{ transition: "0.3s" }}
    >
      <div className="card-body d-flex align-items-center gap-3">
        {/* Product Image */}
        <img
       
          alt={item.name}
          className="rounded-3"
          style={{
            width: "70px",
            height: "70px",
            objectFit: "cover",
            background: "#f8f9fa",
          }}
        />

        {/* Product Info */}
        <div className="flex-grow-1">
          <h6 className="mb-1 fw-bold">{item.name}</h6>

          <div className="d-flex align-items-center gap-2">
            <span className="badge bg-success px-3 py-2">
              ₹{item.price}
            </span>

            {item.quantity && (
              <span className="badge bg-primary px-3 py-2">
                Qty: {item.quantity}
              </span>
            )}
          </div>
        </div>

        {/* Remove Button */}
        <button
  className="btn btn-outline-danger rounded-circle d-flex align-items-center justify-content-center"
  onClick={() => onRemove(item.id)}
  style={{
    width: "40px",
    height: "80px",
    padding: 0,
  }}
>
  <FaTrash size={16} />
</button>

      </div>
    </div>
  );
}
