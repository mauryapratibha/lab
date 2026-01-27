import React from "react";

export default function ReplaceCartPopup({ show, onConfirm, onCancel }) {
  if (!show) return null;

  return (
    <>
      {/* Background Overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
          zIndex: 1050,
        }}
      />

      {/* Centered Popup */}
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1060,
        }}
      >
        <div
          className="bg-white p-5 rounded-4 shadow-lg text-center"
          style={{ width: "380px", maxWidth: "90%" }}
        >
          <h4 className="text-danger fw-bold mb-3">Replace Cart?</h4>
          <p className="mb-4">
            Your cart contains items from another lab.<br />
            Do you want to .
          </p>

          <div className="d-flex justify-content-center gap-3">
            {/* Cancel Button */}
            <button
              className="btn btn-danger fw-bold px-4"
              onClick={onCancel}
            >
              Cancel
            </button>

            {/* Confirm Button */}
            <button
              className="btn btn-success fw-bold px-4"
              onClick={onConfirm}
            >
              Yes, Replace
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
