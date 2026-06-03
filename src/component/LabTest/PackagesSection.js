import React, { useEffect, useState } from "react";
import Slider from "react-slick";

import { getAllPackages } from "../../services/LabTestApi/packageService";
import GetPackageDetails from "./GetPackageDetails";

import { useSelector } from "react-redux";
import { usePackageCartActions } from "../../hooks/usePackageCartActions";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../index.css";

import { FaShoppingCart } from "react-icons/fa";

export default function PackagesSection({ labId }) {

  const [packages, setPackages] = useState([]);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [showPackageDetails, setShowPackageDetails] = useState(false);
  const [loading, setLoading] = useState(false);

  const cart = useSelector((state) => state.cart.items || []);
  const { addPackage, removePackage } = usePackageCartActions();

  // ================= LOAD PACKAGES =================
  useEffect(() => {
    const loadPackages = async () => {
      try {
        setLoading(true);

        const data = await getAllPackages();

        console.log("🔥 ALL PACKAGES:", data);
        console.log("👉 CURRENT LAB ID:", labId);

        // ✅ FILTER BY LAB ID
        const filtered = (data || []).filter(
          (pkg) => Number(pkg.labId) === Number(labId)
        );

        console.log("🎯 FILTERED PACKAGES:", filtered);

        setPackages(filtered);
      } catch (error) {
        console.log("❌ Package API Error:", error);
        setPackages([]);
      } finally {
        setLoading(false);
      }
    };

    if (labId) {
      loadPackages();
    }
  }, [labId]);

  // ================= HANDLERS =================
  const handleCardClick = (pkg) => {
    setSelectedPackageId(pkg.packageId);
    setShowPackageDetails(true);
  };

  const isPackageAdded = (packageId) =>
    cart?.some(
      (item) =>
        Number(item.productId) === Number(packageId) &&
        Number(item.categoryId) === 3
    );

  // ================= SLIDER SETTINGS =================
  const settings = {
    dots: false,
    infinite: packages.length > 5,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  // ================= EMPTY STATE =================
  if (!loading && packages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 bg-white rounded-xl shadow-md mt-4">

        <div className="text-6xl mb-3 animate-bounce">📦</div>

        <h2 className="text-xl font-bold text-gray-700">
          No Packages Available
        </h2>

        <p className="text-sm text-gray-500 mt-2 text-center">
          This lab currently has no packages listed.
        </p>

      </div>
    );
  }

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="relative px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">

      {/* TITLE */}
      <h4 className="text-center text-2xl font-extrabold mb-6 text-red-600">
        Packages
      </h4>

      {/* SLIDER */}
      <Slider {...settings}>
        {packages.map((pkg) => {
          const added = isPackageAdded(pkg.packageId);

          return (
            <div key={pkg.packageId} className="px-2">

              <div
                className="bg-white rounded-xl shadow-md p-3 h-[180px] flex flex-col justify-between cursor-pointer hover:shadow-lg transition"
                onClick={() => handleCardClick(pkg)}
              >

                {/* NAME */}
                <h6 className="text-red-700 font-semibold text-sm truncate">
                  {pkg.packageName}
                </h6>

                {/* TEST COUNT */}
                <p className="text-gray-600 text-sm">
                  {pkg.details?.length || 0} Tests
                </p>

                {/* PRICE */}
                <div className="text-green-600 font-bold text-sm">
                  ₹{pkg.discountPrice || pkg.packagePrice}
                </div>

                {/* BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    added ? removePackage(pkg) : addPackage(pkg);
                  }}
                  className={`flex items-center justify-center gap-1 px-3 py-1 border rounded text-sm transition ${
                    added
                      ? "bg-red-100 text-red-700 border-red-700"
                      : "bg-blue-100 text-blue-700 border-blue-700"
                  }`}
                >
                  <FaShoppingCart size={14} />
                  {added ? "Remove" : "Add"}
                </button>

              </div>
            </div>
          );
        })}
      </Slider>

      {/* DETAILS MODAL */}
      {showPackageDetails && (
        <GetPackageDetails
          id={selectedPackageId}
          onClose={() => setShowPackageDetails(false)}
        />
      )}
    </div>
  );
}