// src/component/Navbar/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaShoppingCart,
  FaBars,
  FaPills,
  FaFlask,
  FaSpa,
  FaHeartbeat,
  FaDumbbell,
  FaBlog,
  FaHandHoldingHeart,
} from "react-icons/fa";

import { useCart } from "../../context/CartContext";
import { useLocationContext } from "../../context/LocationContext";

import SearchBar from "./SearchBar";
import ProfileMenu from "./ProfileMenu";
import SignInButton from "./SignInButton";
import CartPageDrawer from "../Cart/CartPage";

import logo from "../assets/images/medrpha_logo.png";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [user, setUser] = useState(null);
  const [showCartDrawer, setShowCartDrawer] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();
  const { address, loading, fetchLocation } = useLocationContext();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("medarphaUser"));
    if (storedUser) setUser(storedUser);
  }, []);

  useEffect(() => {
    fetchLocation();
  }, []);

  useEffect(() => {
    setIsCollapsed(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("medarphaUser");
    setUser(null);
    navigate("/signin");
  };

  return (
    <>
      {/* ================== GLOBAL NAVBAR STYLES ================== */}
      <style>{`
        /* top navbar */
        .top-navbar {
          height: 80px;
          z-index: 1030;
        }

        /* second navbar */
        .fixed-bottom-navbar {
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          height: 50px;
          z-index: 1020;
          background: #fff;
          border-bottom: 1px solid #eee;
        }

        .fixed-bottom-navbar .container {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 2rem;
          height: 100%;
        }

        .fixed-bottom-navbar .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          height: 100%;
          line-height: 50px;
          font-size: 16px;
          white-space: nowrap;
        }

        .fixed-bottom-navbar .nav-link:hover {
          color: #be070a;
        }

        /* mobile menu */
        .mobile-nav {
          background: #fff;
          border-top: 1px solid #eee;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .mobile-nav .nav-link {
          padding: 14px 0;
          border-bottom: 1px solid #eee;
        }

        /* page spacing (VERY IMPORTANT) */
        .page-content-offset {
          margin-top: 130px; /* 80 + 50 */
        }
      `}</style>

      {/* ================== TOP NAVBAR ================== */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm top-navbar">
        <div className="container-fluid d-flex justify-content-between align-items-center">

          <Link to="/" className="navbar-brand d-flex align-items-center">
            <img src={logo} alt="Logo" height="35" />
          </Link>

          <div
            className="d-none d-lg-flex text-truncate"
            style={{ cursor: "pointer", maxWidth: "400px" }}
            onClick={fetchLocation}
          >
            <FaMapMarkerAlt className="me-2 text-danger" />
            {loading ? "Detecting..." : address || "Detect Location"}
          </div>

          <div className="d-flex align-items-center">
            <div className="d-none d-lg-block me-3" style={{ width: "400px" }}>
              <SearchBar />
            </div>

            <div
              className="position-relative me-3"
              onClick={() => setShowCartDrawer(true)}
              style={{ cursor: "pointer" }}
            >
              <FaShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                  {totalItems}
                </span>
              )}
            </div>

            {user ? (
              <ProfileMenu user={user} onLogout={handleLogout} />
            ) : (
              <SignInButton />
            )}

            <button
              className="btn d-lg-none ms-2"
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </nav>

      {/* ================== MOBILE MENU ================== */}
      {isCollapsed && (
        <div className="mobile-nav d-lg-none mt-5 pt-3 text-center">
          <Link className="nav-link mt-3" to="/medicine">Medicine</Link>
          <Link className="nav-link" to="/labtest">Lab</Link>
          <Link className="nav-link" to="/beauty">Beauty</Link>
          <Link className="nav-link" to="/wellness">Wellness</Link>
          <Link className="nav-link" to="/fitness">Fitness</Link>
          <Link className="nav-link" to="/blogs">Blogs</Link>
          <Link className="nav-link" to="/selfcare">Selfcare</Link>
        </div>
      )}

      {/* ================== SECOND FIXED NAVBAR ================== */}
      <nav className="navbar navbar-light shadow-sm fixed-bottom-navbar d-none d-lg-flex">
        <div className="container">
          <Link to="/medicine" className="nav-link fw-semibold">
            <FaPills /> Medicine
          </Link>
          <Link to="/labtest" className="nav-link fw-semibold">
            <FaFlask /> Lab
          </Link>
          <Link to="/beauty" className="nav-link fw-semibold">
            <FaSpa /> Beauty
          </Link>
          <Link to="/wellness" className="nav-link fw-semibold">
            <FaHeartbeat /> Wellness
          </Link>
          <Link to="/fitness" className="nav-link fw-semibold">
            <FaDumbbell /> Fitness
          </Link>
          <Link to="/blogs" className="nav-link fw-semibold">
            <FaBlog /> Blogs
          </Link>
          <Link to="/selfcare" className="nav-link fw-semibold">
            <FaHandHoldingHeart /> Selfcare
          </Link>
        </div>
      </nav>

      {showCartDrawer && (
        <CartPageDrawer onClose={() => setShowCartDrawer(false)} />
      )}
    </>
  );
}

export default Navbar;
