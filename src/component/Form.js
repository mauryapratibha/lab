import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { FaMapMarkerAlt, FaEdit } from "react-icons/fa";
import home1 from "./assets/images/home1.avif";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Form.css"; // Floating label animation

export default function FormModal({ show, handleClose, selectedLab }) {
  const [showEdit, setShowEdit] = useState(false);
  const [isNewAddress, setIsNewAddress] = useState(false);

  // ✅ Main address stored
  const [savedAddress, setSavedAddress] = useState({
    home: "Flat No.3A",
    house: "Green Meadows Complex",
    landmark: "Thiruvanmiyur Beach Road",
    locality: "Chennai",
    pincode: "600041",
    type: "Home",
  });

  // ✅ Temporary state used while editing or adding
  const [address, setAddress] = useState(savedAddress);

  // 🔹 Open Edit Modal
  const handleEditOpen = (newAddress = false) => {
    if (newAddress) {
      setAddress({
        home: "",
        house: "",
        landmark: "",
        locality: "",
        pincode: "",
        type: "",
      });
      setIsNewAddress(true);
    } else {
      setAddress(savedAddress);
      setIsNewAddress(false);
    }
    setShowEdit(true);
  };

  const handleEditClose = () => setShowEdit(false);

  // 🔹 Handle input changes
  const handleChange = (field, value) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  // 🔹 Save / Update Address with API Call
  const handleSave = async () => {
    try {
      // Example body (adjust according to backend API)
      const payload = {
        home: address.home,
        house: address.house,
        landmark: address.landmark,
        locality: address.locality,
        pincode: address.pincode,
        type: address.type,
      };

      const response = await fetch(
        "https://www.online-tech.in/api/Customer/UserAddressesUpdate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
      console.log("API Response:", data);

      if (response.ok) {
        setSavedAddress(address);
        alert("✅ Address updated successfully!");
        setShowEdit(false);
      } else {
        alert(`❌ Failed to update: ${data.message || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error updating address:", error);
      alert("⚠️ Network error while updating address.");
    }
  };

  const fullAddress =
    savedAddress.home &&
    savedAddress.house &&
    savedAddress.landmark &&
    savedAddress.locality &&
    savedAddress.pincode
      ? `${savedAddress.home}, ${savedAddress.house}, ${savedAddress.landmark}, ${savedAddress.locality} - ${savedAddress.pincode} (${savedAddress.type || "Type not selected"})`
      : "No address added yet.";

  return (
    <>
      {/* 🔹 Main Modal */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton className="border-0 bg-light"></Modal.Header>

        <Modal.Body className="px-2 py-2">
          {selectedLab && (
            <>
              {/* 🔹 Lab Image */}
              <div className="text-center mb-3">
                <img
                  src={selectedLab.img || home1}
                  alt={selectedLab.name}
                  className="img-fluid shadow-sm"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />
              </div>

              {/* 🔹 Lab Info */}
              <h5 className="fw-semibold text-danger mb-2 ms-3">
                Lab Information
              </h5>
              <div className="d-flex flex-column gap-2 mb-4">
                <div className="d-flex ms-3 border-bottom pb-1">
                  <strong className="ms-2">Name:</strong>
                  <span className="ms-4">{selectedLab.name}</span>
                </div>
                <div className="d-flex ms-3 border-bottom pb-1">
                  <strong className="ms-2">Rating:</strong>
                  <span className="ms-4">
                    {selectedLab.rating} ⭐ ({selectedLab.reviews} reviews)
                  </span>
                </div>
                <div className="d-flex ms-3 border-bottom pb-1">
                  <strong className="ms-2">Distance:</strong>
                  <span className="ms-4">{selectedLab.distance} km</span>
                </div>
                <div className="d-flex ms-3 border-bottom pb-1">
                  <strong className="ms-2">Hours:</strong>
                  <span className="ms-4">{selectedLab.hours} hrs</span>
                </div>
                <div className="d-flex ms-3 border-bottom pb-1">
                  <strong className="ms-2">Cost:</strong>
                  <span className="ms-4">₹{selectedLab.cost}</span>
                </div>
              </div>

              {/* 🔹 Contact Details */}
              <h5 className="fw-semibold text-danger mb-2 ms-3">
                Contact Details
              </h5>
              <div className="d-flex ms-3 border-bottom pb-1 mb-1">
                <strong className="ms-2">Phone:</strong>
                <span className="ms-4">{selectedLab.phone || "N/A"}</span>
              </div>
              <div className="d-flex ms-3 border-bottom pb-1 mb-4">
                <strong className="ms-2">Address:</strong>
                <span className="ms-4">
                  {selectedLab.address || "Not Available"}
                </span>
              </div>

              {/* 🔹 Pickup Location */}
              <div className="container mt-5 mb-4" style={{ maxWidth: "500px" }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-semibold text-danger mb-0 d-flex align-items-center gap-2 ms-2">
                    <FaMapMarkerAlt className="text-danger" />
                    Pickup Location
                  </h5>
                  <FaEdit
                    className="text-secondary"
                    style={{ cursor: "pointer", fontSize: "1.2rem" }}
                    title="Update Address"
                    onClick={() => handleEditOpen(false)}
                  />
                </div>
                <p className="mb-0 text-muted ms-2">{fullAddress}</p>
              </div>

              {/* 🔹 Add New Address Button */}
              <div className="text-center mt-4 mb-2">
                <button
                  className="btn px-4 py-2 w-50"
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "red",
                    fontWeight: "500",
                  }}
                  onClick={() => handleEditOpen(true)}
                >
                  Add New Address
                </button>
              </div>

              <div className="text-center mt-4 mb-2">
                <button
                  className="btn btn-outline-danger px-4 py-2 w-50"
                  onClick={() => handleEditOpen(true)}
                >
                  Select Address
                </button>
              </div>
            </>
          )}
        </Modal.Body>

        <Modal.Footer className="border-0">
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="danger">Confirm Pickup</Button>
        </Modal.Footer>
      </Modal>

      {/* 🔹 Edit/Add Address Modal */}
      <Modal show={showEdit} onHide={handleEditClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {isNewAddress ? "Add New Pickup Address" : "Update Pickup Address"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {[
            { label: "Home", key: "home" },
            { label: "House No.", key: "house" },
            { label: "Landmark", key: "landmark" },
            { label: "Locality", key: "locality" },
            { label: "Pincode", key: "pincode" },
          ].map((field) => (
            <div className="floating-label mb-3" key={field.key}>
              <input
                type="text"
                className="form-control"
                value={address[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                required
              />
              <label>{field.label}</label>
            </div>
          ))}

          {/* 🔹 Select Address Type */}
          <h6 className="fw-bold text-danger mt-4 mb-3 text-center">
            Select Address Type
          </h6>
          <div className="d-flex justify-content-center gap-3">
            {["Home", "Office", "Other"].map((type) => (
              <button
                key={type}
                className={`btn py-1 px-3 border-2 rounded-3 ${
                  address.type === type
                    ? "border-danger text-danger"
                    : "border-secondary text-secondary"
                }`}
                style={{ background: "transparent", fontWeight: "500" }}
                onClick={() => handleChange("type", type)}
              >
                {type === "Home" && "🏠 "}
                {type === "Office" && "🏢 "}
                {type === "Other" && "📍 "}
                {type}
              </button>
            ))}
          </div>
        </Modal.Body>

        <Modal.Footer className="justify-content-center">
          <Button
            variant="danger"
            className="text-center px-4 w-75 text-light"
            onClick={handleSave}
          >
            {isNewAddress ? "Add Address" : "Update Address"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
