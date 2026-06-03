// src/pages/PackageDetails.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import PackagesSection from "./PackagesSection";
import { useLabCart } from "../../context/LabCartContext";
import "../../index.css"; // Tailwind styles

export default function PackageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const packageId = Number(id);

  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const labId = 1; 
  const { handleAddItem, showReplacePopup, pendingItem, confirmReplaceCart, cancelReplaceCart } = useLabCart();

  useEffect(() => {
    const loadPackages = async () => {
      try {
        const res = await axios.get(`https://online-tech.in/api/Package?id=${labId}`);
        if (Array.isArray(res.data)) {
          setPackages(res.data);
          const pkg = res.data.find((p) => Number(p.packageId) === packageId);
          if (!pkg) {
            setSelectedPackage({ packageName: "Unknown Package", packagePrice: 0, details: [] });
            return;
          }
          if (!Array.isArray(pkg.details)) pkg.details = [];
          pkg.details = pkg.details.map((t, idx) => ({
            id: t.id || t.TestID || idx,
            testName: t.testName || t.TestName || "Unknown Test",
            testPrice: t.testPrice || t.TestPrice || 0,
          }));
          setSelectedPackage(pkg);
        }
      } catch (err) {
        setSelectedPackage({ packageName: "Error loading package", packagePrice: 0, details: [] });
      }
    };
    loadPackages();
  }, [labId, packageId]);

  if (!selectedPackage) return <p className="text-center mt-10 text-gray-500">Loading package...</p>;

  const addPackageToCart = () => {
    if (!selectedPackage?.details?.length) return;
    selectedPackage.details.forEach((test) => {
      handleAddItem(
        { testID: test.id, testName: test.testName, testPrice: test.testPrice, labId },
        labId
      );
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Package Title */}
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-red-600">{selectedPackage.packageName}</h2>
        <p className="text-xl text-green-600 font-semibold mt-2">
          {selectedPackage.discountPrice && selectedPackage.discountPrice > 0 ? (
            <>
              <span className="line-through text-gray-400 mr-2">{selectedPackage.packagePrice}</span>
              {selectedPackage.discountPrice}
            </>
          ) : (
            selectedPackage.packagePrice
          )}
        </p>
      </div>

      {/* Included Tests */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Included Tests</h3>
        {selectedPackage.details.length === 0 ? (
          <p className="text-gray-500 text-center">Is package me koi test nahi hai.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {selectedPackage.details.map((test) => (
              <div key={test.id} className="bg-white shadow rounded-lg p-4 flex flex-col items-center h-36 justify-between">
                <h4 className="font-medium text-gray-800 text-center truncate w-full">{test.testName}</h4>
                <p className="text-green-600 font-bold">₹{test.testPrice}</p>
                <button
                  onClick={() =>
                    handleAddItem({ testID: test.id, testName: test.testName, testPrice: test.testPrice, labId }, labId)
                  }
                  className="flex items-center space-x-1 px-3 py-1 rounded-full border border-green-700 text-green-700 bg-green-100 text-sm font-medium transition-all duration-200 hover:scale-105"
                >
                  <span>Add</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Full Package Button */}
      {selectedPackage.details.length > 0 && (
        <div className="text-center mb-8">
          <button
            onClick={addPackageToCart}
            className="px-6 py-2 rounded-full bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
          >
            Add Full Package to Cart
          </button>
        </div>
      )}

      {/* Other Packages Section */}
      {packages.length > 1 && (
        <PackagesSection
          packages={packages.filter((p) => p.packageId !== packageId)}
          onPackageClick={(pkgId) => navigate(`/PackageDetails/${pkgId}`)}
        />
      )}

      {/* Replace Cart Popup */}
      {showReplacePopup && pendingItem && (
        <div className="bg-white p-4 shadow rounded border mt-6 max-w-md mx-auto text-center">
          <p className="mb-4">Cart me already items hai dusre lab ke. Replace karna hai?</p>
          <div className="flex justify-center gap-4">
            <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700" onClick={confirmReplaceCart}>
              Yes
            </button>
            <button className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400" onClick={cancelReplaceCart}>
              No
            </button>
          </div>
        </div>
      )}
    </div>
  );
}