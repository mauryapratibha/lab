import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UpdateProfileModal from "./UpdateProfileModal";

export default function ProfileMenu({ user, onLogout }) {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [displayName, setDisplayName] = useState("");

  // ✅ FIX: force re-render safe sync
  useEffect(() => {
    if (!user) {
      setDisplayName("User");
      return;
    }

    const name = user.customerName || user.identifier || "User";

    setDisplayName(
      name.length > 12 ? name.slice(0, 12) + "..." : name
    );
  }, [user?.customerName, user?.identifier]);

  const handleNavigate = (path) => {
    navigate(path);
    setShowDropdown(false);
  };

  return (
    <div className="dropdown" style={{ position: "relative" }}>

      {/* PROFILE BUTTON */}
      <button
        className="btn btn-outline-danger fw-semibold rounded-pill profile-btn"
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setShowDropdown((prev) => !prev);
        }}
      >
        <i className="bi bi-person-circle fs-5"></i>

        {/* OPTIONAL: avatar support if you want later */}
        {user?.photo && (
          <img
            src={`${user.photo}?t=${Date.now()}`}
            alt="profile"
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              marginLeft: 8,
              objectFit: "cover",
            }}
          />
        )}

        <span className="profile-name">{displayName}</span>
      </button>

      {/* DROPDOWN */}
      <ul
        className={`dropdown-menu dropdown-menu-end shadow-sm profile-dropdown ${
          showDropdown ? "show" : ""
        }`}
        style={{ minWidth: "180px" }}
      >
        <li>
          <button
            className="dropdown-item"
            onClick={() => handleNavigate("/profile")}
          >
            My Profile
          </button>
        </li>

        <li>
          <button
            className="dropdown-item"
            onClick={() => {
              setShowModal(true);
              setShowDropdown(false);
            }}
          >
            Update Profile
          </button>
        </li>

        <li>
          <hr className="dropdown-divider" />
        </li>

        <li>
          <button
            className="dropdown-item text-danger"
            onClick={onLogout}
          >
            Logout
          </button>
        </li>
      </ul>

      {/* MODAL */}
      <UpdateProfileModal
        show={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}