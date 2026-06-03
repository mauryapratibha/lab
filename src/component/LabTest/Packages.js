import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllPackages } from "../../services/LabTestApi/packageService";
import GetPackageDetails from "./GetPackageDetails";
import ReplaceCartPopup from "../LabTest/ReplaceCartPopup";
import { usePackageCartActions } from "../../hooks/usePackageCartActions";
import { useSelector } from "react-redux";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../index.css";
import { FaShoppingCart, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function PackagePage() {
  const [packages, setPackages] = useState([]);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [showPackageDetails, setShowPackageDetails] = useState(false);

  const cart = useSelector((state) => state.cart.items || []);

  const { addPackage, removePackage } = usePackageCartActions();

useEffect(() => {
  const loadPackages = async () => {
    const data = await getAllPackages();

    const filtered = data.filter((pkg) => {
      return (
        (pkg.isActive === true || pkg.isActive === "true") &&
        (pkg.isPopular === true || pkg.isPopular === "true")
      );
    });

    setPackages(filtered);
  };

  loadPackages();
}, []);

  const handleCardClick = (pkg) => {
    setSelectedPackageId(pkg.packageId);
    setShowPackageDetails(true);
  };

  const handleAdd = async (pkg) => {
    const res = await addPackage({
      packageId: pkg.packageId,
      packageName: pkg.packageName,
      packagePrice: pkg.packagePrice,
      discountPrice: pkg.discountPrice,
      labId: pkg.labId,
    });
  };

  const handleRemove = async (pkg) => {
    const res = await removePackage({
      packageId: pkg.packageId,
      packagePrice: pkg.packagePrice,
      labId: pkg.labId,
    });
  };

  const isPackageAdded = (packageId) =>
    cart.some(
      (item) =>
        Number(item.productId) === Number(packageId) &&
        Number(item.categoryId) === 3
    );

  // ✅ CUSTOM ARROWS
  const NextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute right-[-10px] top-1/2 -translate-y-1/2 z-10
      bg-white shadow-md p-2 rounded-full cursor-pointer hover:bg-gray-100"
    >
      <FaChevronRight />
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute left-[-10px] top-1/2 -translate-y-1/2 z-10
      bg-white shadow-md p-2 rounded-full cursor-pointer hover:bg-gray-100"
    >
      <FaChevronLeft />
    </div>
  );

  const settings = {
    dots: false,
    infinite: packages.length > 5,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="relative px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">
        <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
 Popular Packages
</h4>

      {/* SLIDER */}
      <div className="relative">
        <Slider {...settings}>
          {packages.map((pkg) => {
            const added = isPackageAdded(pkg.packageId);
            const testCount = pkg.details?.length || 0;

            return (
              <div key={pkg.packageId} className="px-2">
                <div
                  className="bg-white rounded-xl shadow-md flex flex-col justify-between p-3 border border-gray-200 h-[180px] cursor-pointer"
                  onClick={() => handleCardClick(pkg)}
                >

                  {/* NAME */}
                  <h6 className="text-red-700 font-semibold text-sm truncate mb-1">
                    {pkg.packageName}
                  </h6>

                  {/* TEST COUNT */}
                  <p className="text-gray-700 text-sm font-medium mb-2">
                    {testCount} {testCount > 1 ? "Tests" : "Test"}
                  </p>

                  {/* PRICE + BUTTON */}
                  <div className="flex justify-between items-center mt-auto">

                    <div className="text-sm font-bold text-green-600">
                      {pkg.discountPrice && pkg.discountPrice > 0 ? (
                        <span>
                          <span className="line-through text-gray-400 mr-1">
                            ₹{pkg.packagePrice}
                          </span>
                          ₹{pkg.discountPrice}
                        </span>
                      ) : (
                        <span>₹{pkg.packagePrice}</span>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        added ? handleRemove(pkg) : handleAdd(pkg);
                      }}
                      className={`flex items-center gap-1 px-3 py-1 rounded border text-sm font-medium transition
                      ${
                        added
                          ? "bg-red-100 text-red-700 border-red-700"
                          : "bg-blue-100 text-blue-700 border-blue-700"
                      }`}
                    >
                      <FaShoppingCart size={14} />
                      <span>{added ? "Remove" : "Add"}</span>
                    </button>

                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>

      {/* DETAILS MODAL */}
      {showPackageDetails && (
        <GetPackageDetails
          id={selectedPackageId}
          onClose={() => setShowPackageDetails(false)}
        />
      )}

      <ReplaceCartPopup />
    </div>
  );
}