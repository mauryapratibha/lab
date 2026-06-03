import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; // Added useNavigate
import {
  FaMapMarkerAlt,
  FaBars,
  FaChevronDown,
} from "react-icons/fa";
import {
  User,
  LogOut,
  Download,
  Pill,
  FlaskConical,
  Activity,
  Package,
} from "lucide-react";

import SearchBar from "./SearchBar";
import SignInButton from "./SignInButton";
import LocationPopup from "../common/LocationPopup";
import LogoutPopup from "../../component/common/LogoutPopup";
import MobileSidebar from "./MobileSidebar";

import logo from "../assets/images/medrpha_logo.png";
import cartIcon from "../assets/images/add to cart.png";

import useNavbarAPI from "../../services/Navbar/NavbarAPI"; // Updated import path

export default function Navbar({ onCartClick }) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  const location = useLocation();
  const navigate = useNavigate(); // Added missing navigate

  const {
    user,
    totalItems,
    address,
    loading,
    fetchLocation,
    displayName,
    openCart,
    confirmLogout,
  } = useNavbarAPI();

  const handleLogoutClick = () => {
    setShowLogoutPopup(true);
  };

  const handleNavigate = (path) => {
    navigate(path);
    setShowProfileDropdown(false);
  };

  // Click outside handler
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowProfileDropdown(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const navItems = [
    { name: "Medicine", route: "/medicine", icon: <Pill size={18} /> },
    { name: "Lab Tests", route: "/labtest", icon: <FlaskConical size={18} /> },
    { name: "Lab", route: "/lab", from: "lab", icon: <Activity size={18} /> },
    { name: "Packages", route: "/lab", from: "packages", icon: <Package size={18} /> },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
        <div className="h-16 md:h-20 px-2 sm:px-3 md:px-4 flex items-center justify-between gap-2">
          {/* LEFT */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              className="lg:hidden w-9 h-9 md:w-10 md:h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition"
              onClick={(e) => {
                e.stopPropagation();
                setShowMobileMenu(true);
              }}
            >
              <FaBars size={17} />
            </button>

            <Link to="/">
              <img src={logo} alt="logo" className="h-6 sm:h-7 md:h-9 object-contain" />
            </Link>
          </div>

          {/* SEARCH */}
          <div className="hidden lg:flex flex-1 mx-4 max-w-xl">
            <SearchBar />
          </div>

          {/* RIGHT */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 md:gap-5">
            {/* LOCATION */}
            <div
              onClick={fetchLocation}
              className="hidden md:flex items-center gap-1 text-gray-600 text-xs lg:text-sm cursor-pointer max-w-[120px] lg:max-w-[220px] hover:text-red-500 transition"
            >
              <FaMapMarkerAlt className="text-red-500 text-sm lg:text-lg flex-shrink-0" />
              <span className="truncate font-medium">
                {loading ? "Detecting..." : address || "Location"}
              </span>
              <FaChevronDown
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenPopup(true);
                }}
                className="text-gray-500 text-[10px] flex-shrink-0 cursor-pointer"
              />
            </div>

            {/* DOWNLOAD APP */}
            <button className="hidden 2xl:flex items-center gap-2 border border-red-500 text-red-500 px-3 py-2 rounded-xl text-sm hover:bg-red-50 transition-all duration-200">
              <Download size={15} />
              Download App
            </button>

            {/* CART */}
            <div
              className="relative cursor-pointer flex items-center justify-center w-9 h-9 md:w-10 md:h-10 mr-1 sm:mr-2"
              onClick={(e) => {
                e.stopPropagation();
                openCart();
              }}
            >
              <img src={cartIcon} alt="cart" className="w-5 h-5 md:w-6 md:h-6 object-contain" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] min-w-[16px] h-[16px] px-1 flex items-center justify-center rounded-full font-semibold">
                  {totalItems}
                </span>
              )}
            </div>

            {/* USER */}
            {user ? (
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setShowProfileDropdown((prev) => !prev)}
                  className="flex items-center gap-2 border border-red-500 text-red-500 pl-1.5 pr-2 sm:pr-3 py-1 rounded-full text-[11px] sm:text-xs md:text-sm hover:bg-red-50 transition-all duration-200 max-w-[115px] sm:max-w-[150px]"
                >
                  <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-red-100 flex items-center justify-center text-[10px] md:text-[11px] font-bold flex-shrink-0">
                    {displayName?.charAt(0)}
                  </div>
                  <span className="truncate font-medium">{displayName}</span>
                </button>

                {showProfileDropdown && (
                  <div className="absolute right-0 mt-3 w-64 max-w-[92vw] bg-white shadow-2xl rounded-3xl py-3 z-50 border border-gray-100 overflow-hidden">
                    <div className="px-5 pb-4 border-b">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500 font-bold text-lg">
                          {displayName?.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm text-gray-800 truncate">
                            {displayName}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleNavigate("/profile")}
                      className="w-full flex items-center gap-3 px-5 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200 font-medium"
                    >
                      <User size={18} className="text-gray-500" />
                      My Profile
                    </button>

                    <div className="px-4 pt-2">
                      <button
                        onClick={handleLogoutClick}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-semibold shadow-md hover:from-red-600 hover:to-red-700 active:scale-[0.98] transition-all duration-200"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="scale-[0.80] sm:scale-[0.90] md:scale-100">
                <SignInButton />
              </div>
            )}
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="lg:hidden px-2 sm:px-3 pb-3 bg-white border-t">
          <SearchBar />
        </div>
      </nav>

      {/* DESKTOP SECOND NAV */}
      <div className="hidden lg:flex fixed top-20 w-full bg-white border-y h-14 items-center justify-center z-40 shadow-sm">
        <div className="flex gap-3">
          {navItems.map((item, index) => {
            const isActive =
              location.pathname === item.route &&
              (!item.from || location.state?.from === item.from);
            return (
              <div
                key={index}
                onClick={() =>
                  navigate(item.route, {
                    state: { from: item.from, name: item.name },
                  })
                }
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-medium cursor-pointer transition-all duration-200 ${
                  isActive
                    ? "bg-red-50 text-red-500 border border-red-100 shadow-sm"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                {item.name}
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE SIDEBAR */}
      <MobileSidebar
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
        navItems={navItems}
        location={location}
        navigate={navigate}
        user={user}
        displayName={displayName}
        handleLogoutClick={handleLogoutClick}
        logo={logo}
      />

      {/* POPUPS */}
      <LogoutPopup
        isOpen={showLogoutPopup}
        onCancel={() => setShowLogoutPopup(false)}
        onConfirm={confirmLogout}
      />
      <LocationPopup isOpen={openPopup} onClose={() => setOpenPopup(false)} />
    </>
  );
}