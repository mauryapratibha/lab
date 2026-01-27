import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UpdateProfileModal from "./UpdateProfileModal";

export default function ProfileMenu({ user, onLogout }) {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const displayName =
    user?.identifier?.length > 12
      ? user.identifier.slice(0, 12) + "..."
      : user.identifier;

  return (
    <>
      <style>{`
        /* ================= PROFILE BUTTON ================= */
        .profile-btn {
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* ================= DROPDOWN ================= */
        .profile-dropdown {
          min-width: 180px;
        }

        /* ================= MOBILE VIEW ================= */
        @media (max-width: 576px) {
          .profile-btn {
            padding: 6px 10px;
            font-size: 14px;
          }

          /* hide name on very small screens */
          .profile-name {
            display: none;
          }

          .profile-dropdown {
            min-width: 100%;
          }
        }

        /* ================= TABLET VIEW ================= */
        @media (max-width: 768px) {
          .profile-btn {
            font-size: 15px;
          }
        }
      `}</style>

      <div className="dropdown">
        <button
          className="btn btn-outline-danger fw-semibold rounded-pill dropdown-toggle profile-btn"
          type="button"
          id="profileMenuButton"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <i className="bi bi-person-circle fs-5"></i>
          <span className="profile-name">{displayName}</span>
        </button>

        <ul
          className="dropdown-menu dropdown-menu-end shadow-sm profile-dropdown"
          aria-labelledby="profileMenuButton"
        >
          <li>
            <button
              className="dropdown-item"
              onClick={() => navigate("/profile")}
            >
              My Profile
            </button>
          </li>

          <li>
            <button
              className="dropdown-item"
              onClick={() => setShowModal(true)}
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

        {/* ================= MODAL ================= */}
        <UpdateProfileModal
          show={showModal}
          onClose={() => setShowModal(false)}
        />
      </div>
    </>
  );
}
