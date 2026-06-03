import React, { useEffect, useState } from "react";
import axios from "axios";
import { usePackageCart } from "../../context/PackageCartContext";
import { useCart } from "../../context/CartContext";
import ReplaceCartPopup from "./ReplaceCartPopup";
import {
  FaBoxOpen,
  FaCoins,
  FaTag,
  FaCheckCircle,
  FaVial,
} from "react-icons/fa";

export default function GetPackageDetailsTailwind({ id, onClose }) {
  const [packageData, setPackageData] = useState(null);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  const {
    handleAddPackageItem,
    handleRemovePackage,
    showReplacePopup,
    pendingItem,
    confirmReplaceCart,
    cancelReplaceCart,
  } = usePackageCart();

  const { cart } = useCart();

  /* ================= FETCH DATA ================= */
  const fetchPackage = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://online-tech.in/api/MasterAPI/TestPackagesById?PackageId=${id}`
      );

      if (res.data?.data?.length > 0) {
        const pkg = res.data.data[0];

        let parsedTests = [];
        if (pkg.testPackageDetailsJson) {
          try {
            parsedTests = JSON.parse(pkg.testPackageDetailsJson);
          } catch {
            parsedTests = [];
          }
        }

        setPackageData({
          packageId: pkg.packageId,
          packageName: pkg.packageName,
          packagePrice: pkg.packagePrice,
          totalPrice: pkg.totalPrice,
          discountPrice: pkg.discountPrice,
          description: pkg.description || "No description available",
          labId: pkg.labId,
          testCount: parsedTests.length,
        });

        setTests(parsedTests);
      } else {
        setPackageData(null);
      }
    } catch (err) {
      console.error(err);
      setPackageData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchPackage();
  }, [id]);

  /* ================= CART LOGIC ================= */
  const isPackageAdded = (packageId) =>
    cart.some(
      (item) =>
        Number(item.productId) === Number(packageId) &&
        item.categoryId === 3
    );

  const addPackageToCart = () => {
    if (!packageData) return;

    handleAddPackageItem(
      {
        productId: packageData.packageId,
        testName: packageData.packageName,
        testPrice: packageData.packagePrice,
        description: packageData.description,
        tests: tests,
        labId: packageData.labId,
      },
      packageData.labId
    );
  };

  /* ================= UI ================= */
if (loading)
  return (
    <div className="flex flex-col items-center justify-center h-60">
      <div className="h-10 w-10 border-4 border-gray-200 border-t-red-500 rounded-full animate-spin"></div>
      <p className="mt-3 text-gray-500">Loading...</p>
    </div>
  );

  if (!packageData)
    return (
      <h4 className="text-center text-red-600 mt-10 font-semibold">
        Package Not Found
      </h4>
    );

  const added = isPackageAdded(packageData.packageId);

 return (
  <>
    {/* Overlay */}
    <div
      className="fixed inset-0 bg-black/30 z-40 transition-opacity"
      onClick={onClose}
    />

    {/* Drawer */}
    <div
      className={`fixed top-0 right-0 h-full w-[90%] sm:w-[420px] bg-gray-50 z-50 shadow-xl transform transition-transform duration-300 ${
        true ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* HEADER */}
      <div className="p-4 border-b bg-white sticky top-0 z-10">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-red-500 border rounded-full w-8 h-8 hover:bg-red-50"
        >
          ✕
        </button>

        <h4 className="font-semibold text-gray-800 flex items-center gap-2">
          <FaBoxOpen className="text-red-500" />
          Package Details
        </h4>
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-80px)]">

        {/* TOP CARD */}
        <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border">
          <div className="bg-red-100 p-3 rounded-lg">
            <FaBoxOpen className="text-red-500 text-xl" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              {packageData.packageName}
            </h3>
            <p className="text-xs text-gray-500">
              {packageData.testCount} Tests Included
            </p>
          </div>
        </div>

        {/* PRICE CARD */}
        <div className="bg-white rounded-xl shadow-sm border p-3 space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <FaCoins /> Price
            </span>
            <span className="font-semibold text-gray-800">
              ₹{packageData.packagePrice}
            </span>
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <FaTag /> Total
            </span>
            <span className="font-semibold text-gray-800">
              ₹{packageData.totalPrice}
            </span>
          </div>

          {packageData.discountPrice > 0 && (
            <div className="flex justify-between text-sm text-green-600 font-semibold">
              <span className="flex items-center gap-1">
                <FaCheckCircle /> Discount
              </span>
              <span>₹{packageData.discountPrice}</span>
            </div>
          )}
        </div>

        {/* ADD BUTTON */}
        <button
          onClick={() =>
            added
              ? handleRemovePackage(packageData)
              : addPackageToCart()
          }
          className={`w-full py-2 rounded-lg text-sm font-medium transition
            ${
              added
                ? "bg-red-100 text-red-600 border border-red-400"
                : "bg-green-600 text-white hover:bg-green-700 shadow"
            }`}
        >
          {added ? "Remove from Cart" : "Add to Cart"}
        </button>

        {/* DESCRIPTION */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-1">
            Description
          </h4>
          <p className="text-xs text-gray-600 leading-relaxed">
            {packageData.description}
          </p>
        </div>

        {/* TEST LIST */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-2">
            Tests Included
          </h4>

          {tests.length > 0 ? (
            <div className="space-y-2">
              {tests.map((test, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center p-2 bg-white border rounded-lg shadow-sm"
                >
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <FaVial className="text-red-400" />
                    {test.TestName || test.testName || "Test"}
                  </div>

                  <span className="text-xs font-semibold text-green-600">
                    ₹{test.TestPriceInPackage || test.testPrice || 0}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-xs">No tests available</p>
          )}
        </div>
      </div>

      {/* POPUP */}
      <ReplaceCartPopup
        show={showReplacePopup && pendingItem !== null}
        onConfirm={confirmReplaceCart}
        onCancel={cancelReplaceCart}
      />
    </div>
  </>
);
}