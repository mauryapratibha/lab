import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useLocationContext } from "../../context/LocationContext";

import { FaMapMarkerAlt } from "react-icons/fa";
import { Search } from "lucide-react";

import {
  fetchLabDetails,
  fetchLabTests,
  fetchPackages,
  fetchLabDistance, // ✅ ADDED
} from "../../services/LabTestApi/LabDetails";

import { useCartActions } from "../../hooks/useCartActions";

import PackagesSection from "./PackagesSection";
import TestDetails from "./TestDetails";

export default function LabDetails() {
  const { id } = useParams();
  const labId = Number(id);

  const location = useLocation();
  const stateLab = location.state?.lab;

  const from = (location.state?.from || "")
    .toString()
    .trim()
    .toLowerCase();

  const { cart = [] } = useCart();
  const { coords } = useLocationContext();

  const {
    addWithReplaceCheck,
    removeItem,
    LoginPopupComponent,
  } = useCartActions();

  const [lab, setLab] = useState(null);
  const [tests, setTests] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [distance, setDistance] = useState(null);
  const [selectedTestId, setSelectedTestId] = useState(null);

  // PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);
  const testsPerPage = 40;

  // SEARCH STATE
  const [testSearch, setTestSearch] = useState("");

  // ✅ REMOVED calculateDistance function - no longer needed

  // ---------------- API LOAD ----------------
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const labData = await fetchLabDetails(labId);
        setLab(labData || stateLab);

        const t = await fetchLabTests({ labId });
        setTests(t || []);

        const p = await fetchPackages(labId);
        setPackages(p);
      } catch (e) {
        console.log("❌ API ERROR:", e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [labId]);

  // ✅ NEW: Fetch distance from API
  useEffect(() => {
    const getDistance = async () => {
      if (!lab || !coords) return;

      try {
        const distanceData = await fetchLabDistance({
          labId: labId,
          userLat: coords.lat,
          userLng: coords.lng,
        });
        
        // API returns: [{"Distance":"28Km","medicineValue":"28Km","labValue":"28Km"}]
        if (distanceData && distanceData.length > 0) {
          const distanceValue = distanceData[0]?.labValue || distanceData[0]?.Distance;
          // Extract numeric value from string like "28Km"
          const numericDistance = parseFloat(distanceValue);
          setDistance(isNaN(numericDistance) ? null : numericDistance);
        } else {
          setDistance(null);
        }
      } catch (error) {
        console.error("❌ Distance API error:", error);
        setDistance(null);
      }
    };

    getDistance();
  }, [lab, coords, labId]);

  // SEARCH FILTER
  const filteredTests = tests.filter((t) =>
    t?.testName?.toLowerCase().includes(testSearch.toLowerCase())
  );

  // PAGINATION WITH FILTER
  const totalPages = Math.ceil(filteredTests.length / testsPerPage);

  const paginatedTests = filteredTests.slice(
    (currentPage - 1) * testsPerPage,
    currentPage * testsPerPage
  );

  // ✅ Use API distance directly - no manual calculation or 20km limit
  const hasDistance = distance !== null;

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const isFromPackages = from === "packages";
  const showTests = !isFromPackages;

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-20">

      {/* HEADER */}
      <div className="bg-white p-4 shadow-md rounded-xl mx-3 flex gap-4 items-center mt-5">

        <img
          src={lab?.image || "https://placehold.co/400x250"}
          alt="lab"
          className="h-[110px] w-[140px] object-contain rounded-lg border bg-gray-50"
        />

        <div className="flex-1">
          <h2 className="text-xl font-bold">
            {lab?.lab_name || lab?.name}
          </h2>

          {lab?.description && (
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
              {lab.description}
            </p>
          )}

          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <FaMapMarkerAlt className="text-red-500" />
            {lab?.address}
          </p>

          {/* ✅ Updated distance display - removed 20km limit */}
          {hasDistance && (
            <p className="text-green-600 text-xs mt-1">
              🚗 {distance} km away
            </p>
          )}
        </div>
      </div>

      {/* ✅ REMOVED the 20km range check - now shows content for all distances */}
      {!hasDistance ? (
        <div className="text-center mt-10">Calculating distance...</div>
      ) : (
        <>
          {/* TESTS */}
          {showTests && (
            <div className="p-3 mt-5">

              <h4 className="text-center text-2xl font-bold mb-4 text-red-600">
                Available Tests
              </h4>

              {/* SEARCH BAR */}
              <div className="flex justify-center mb-5">
                <div className="relative w-full md:w-[400px]">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search test..."
                    value={testSearch}
                    onChange={(e) => {
                      setTestSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2">
                {paginatedTests.map((t) => {
                  const testId = t?.testID || t?.id;

                  const inCart = cart.some(
                    (item) => Number(item.productId) === Number(testId)
                  );
                  
                  const originalPrice = Number(t?.testPrice || t?.TestPrice) || 0;
                  const sellingPrice = Number(t?.sellingPrice || t?.SellingPrice) || originalPrice;
                  const discount = originalPrice - sellingPrice;
                  const img = t?.testImage;

                  return (
                    <div
                      key={testId}
                      onClick={() => setSelectedTestId(testId)}
                      className="bg-white border rounded-xl shadow-sm p-2 flex flex-col w-full max-w-[200px] cursor-pointer hover:shadow-md transition"
                    >
                      {/* IMAGE */}
                      <div className="h-[110px] w-full flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
                        <img
                          src={img}
                          alt="test"
                          className="max-h-full max-w-full object-contain"
                          onError={(e) =>
                            (e.target.src = "https://placehold.co/60x60?text=Test")
                          }
                        />
                      </div>

                      {/* NAME */}
                      <p className="text-[12px] mt-2 line-clamp-2 min-h-[32px] font-semibold text-gray-700 text-center">
                        {t?.testName}
                      </p>

                      {/* PRICE + BUTTON */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-green-600">
                              ₹{sellingPrice}
                            </span>
                            <span className="text-[10px] line-through text-gray-400">
                              ₹{originalPrice}
                            </span>
                          </div>
                          {discount > 0 && (
                            <span className="text-[10px] text-red-500">
                              Save ₹{discount}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            inCart
                              ? removeItem({
                                  productId: testId,
                                  categoryId: 2,
                                  price: sellingPrice,
                                  storeId: labId,
                                  productName: t?.testName,
                                })
                              : addWithReplaceCheck({
                                  productId: testId,
                                  categoryId: 2,
                                  price: sellingPrice,
                                  storeId: labId,
                                  productName: t?.testName,
                                });
                          }}
                          className={`flex items-center justify-center gap-1 px-3 py-1.5 min-w-[75px] rounded-md text-[11px] font-semibold border
                            ${
                              inCart
                                ? "bg-red-50 text-red-600 border-red-500"
                                : "bg-blue-50 text-blue-600 border-blue-500 hover:bg-blue-100"
                            }`}
                        >
                          {inCart ? "Remove" : "Add"}
                        </button>
                      </div>

                      <p className="text-[10px] text-gray-400 truncate mt-1 text-center">
                        {t?.labName || lab?.lab_name}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* PAGINATION */}
              <div className="flex justify-center mt-6 gap-2 flex-wrap items-center">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  className={`px-3 py-1.5 text-sm rounded-md border transition
                    ${
                      currentPage === 1
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-white text-gray-600 hover:bg-gray-100"
                    }`}
                >
                  Prev
                </button>

                {[...Array(totalPages)]
                  .map((_, index) => index + 1)
                  .filter((page) => {
                    return (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    );
                  })
                  .map((page, index, arr) => {
                    const prevPage = arr[index - 1];

                    return (
                      <React.Fragment key={page}>
                        {prevPage && page - prevPage > 1 && (
                          <span className="px-2">...</span>
                        )}

                        <button
                          onClick={() => setCurrentPage(page)}
                          className={`px-3 py-1.5 text-sm rounded-md border transition
                            ${
                              currentPage === page
                                ? "bg-red-500 text-white"
                                : "bg-white text-gray-600 hover:bg-gray-100"
                            }`}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    );
                  })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  className={`px-3 py-1.5 text-sm rounded-md border transition
                    ${
                      currentPage === totalPages
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-white text-gray-600 hover:bg-gray-100"
                    }`}
                >
                  Next
                </button>
              </div>

            </div>
          )}

          <div className="px-3 mt-6">
            <PackagesSection labId={labId} />
          </div>
        </>
      )}

      {selectedTestId && (
        <TestDetails
          id={selectedTestId}
          onClose={() => setSelectedTestId(null)}
        />
      )}

      {LoginPopupComponent}
    </div>
  );
}