import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaWallet,
  FaMapMarkerAlt,
  FaUsers,
  FaQuestionCircle,
  FaFileContract,
  FaInfoCircle,
  FaSignOutAlt,
  FaShoppingBag,
} from "react-icons/fa";

import Address from "./Address/Index";
import Wallet from "./Wallet/Wallet";
import FamilyMemberById from "./FamilyMember/FamilyMemberById";
import CreateFamilyMember from "./FamilyMember/CreateFamilyMember";
import UpdateFamilyMember from "./FamilyMember/updateFamilyMember";
import MyOrders from "./Order/MyOrder";
import Wishlist from "./Wishlist/Wishlist.js"; 

import { getCustomerById } from "../../services/Profile/profile";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const [activeSection, setActiveSection] = useState("profile");

  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(false);

  const [showCreateFamilyForm, setShowCreateFamilyForm] = useState(false);
  const [editMemberData, setEditMemberData] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);

  const userId = parseInt(
    user?.id || user?.userId || user?.UserId || user?.UserID || 0
  );

  useEffect(() => {
    if (userId) {
      setLoading(true);
      getCustomerById(userId)
        .then((data) => data && setUserData(data))
        .catch((err) => console.error("Profile error:", err))
        .finally(() => setLoading(false));
    }
  }, [userId]);

  const handleLogout = () => {
    localStorage.removeItem("medarphaUser");
    window.location.href = "/signin";
  };

  const renderSection = () => {
    switch (activeSection) {
      case "wallet":
        return <Wallet />;

      case "address":
        return <Address />;

      case "orders":
        return <MyOrders />;

      case "wishlist":
        return <Wishlist />;

      case "family":
        if (showCreateFamilyForm) {
          return (
            <CreateFamilyMember
              onSuccess={() => setShowCreateFamilyForm(false)}
              onCancel={() => setShowCreateFamilyForm(false)}
            />
          );
        }

        if (showEditForm && editMemberData) {
          return (
            <UpdateFamilyMember
              editData={editMemberData}
              onSuccess={() => {
                setShowEditForm(false);
                setEditMemberData(null);
              }}
              onCancel={() => {
                setShowEditForm(false);
                setEditMemberData(null);
              }}
            />
          );
        }

        return (
          <FamilyMemberById
            onAddNew={() => setShowCreateFamilyForm(true)}
            onEdit={(data) => {
              setEditMemberData(data);
              setShowEditForm(true);
            }}
          />
        );

      default:
        return (
          <div className="fade-in">
            <h5 className="fw-bold text-danger mb-3">Profile Details</h5>
            {loading ? (
              <p>Loading profile...</p>
            ) : (
              <>
                <p><strong>Name:</strong> {userData.customerName || "N/A"}</p>
                <p><strong>Email:</strong> {userData.emailId || "N/A"}</p>
                <p><strong>Phone:</strong> {userData.phoneNumber || "N/A"}</p>
              </>
            )}
          </div>
        );
    }
  };

  return (
    <div className="container py-5" style={{ minHeight: "100vh" }}>
      <div
        className="card shadow-lg p-4 mx-auto"
        style={{ maxWidth: "1020px", borderRadius: "28px" }}
      >
        <div className="row">

          <div className="col-md-4 border-end" style={{ paddingRight: "25px" }}>
            <div className="text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                className="rounded-circle border border-3 border-danger shadow-sm"
                style={{ width: "120px", height: "120px" }}
              />
              <h5 className="fw-bold text-danger mt-3">{userData.customerName}</h5>
              <p className="text-muted">{userData.emailId}</p>
            </div>

            <div className="mt-4">
              {[
                { id: "profile", icon: <FaInfoCircle />, text: "Profile" },
                { id: "wallet", icon: <FaWallet />, text: "Wallet" },
                { id: "address", icon: <FaMapMarkerAlt />, text: "Address" },
                { id: "family", icon: <FaUsers />, text: "Family Members" },
                { id: "orders", icon: <FaShoppingBag />, text: "My Orders" },
                { id: "wishlist", icon: <FaQuestionCircle />, text: "Saved For Later" },
                { id: "legal", icon: <FaFileContract />, text: "Legal Info" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setShowCreateFamilyForm(false);
                    setShowEditForm(false);
                    setEditMemberData(null);
                  }}
                  className={`btn w-100 text-start fw-semibold d-flex align-items-center my-2 px-3 py-2 shadow-sm ${
                    activeSection === item.id
                      ? "btn-danger text-white"
                      : "btn-light text-danger"
                  }`}
                  style={{ borderRadius: "12px", fontSize: "15px" }}
                >
                  <span className="me-3 fs-5">{item.icon}</span>
                  {item.text}
                </button>
              ))}

              <button
                className="btn btn-danger w-100 fw-semibold mt-3 p-2 rounded-pill"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="me-2" />
                Logout
              </button>
            </div>
          </div>

          <div className="col-md-8 ps-4">{renderSection()}</div>
        </div>
      </div>
    </div>
  );
}
