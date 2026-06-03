import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import { searchTestsBySymptom } from "../../services/LabTestApi/SymptomsDetailsApi";
import { useCartActions } from "../../hooks/useCartActions";

import { Search } from "lucide-react";
import TestDetails from "../../component/LabTest/TestDetails";

// ✅ SAME IMAGE SYSTEM AS YOUR 2nd PAGE
const IMAGE_BASE =
  process.env.REACT_APP_API_URL.replace(/api\/?$/, "") + "TestMasterImage/";

const DEFAULT_IMAGE =
  "https://cdn-icons-png.flaticon.com/512/4076/4076549.png";

export default function SymptomsDetailsPage() {
  const location = useLocation();
  const symptom = location.state?.symptom;
  const symptomId = symptom?.id;

  const cart = useSelector((state) => state.cart.items || []);

  const {
    addWithReplaceCheck,
    removeItem,
    LoginPopupComponent,
  } = useCartActions();

  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTestId, setSelectedTestId] = useState(null);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const testsPerPage = 10;

  // ✅ IMAGE ERROR STATE (same as v2)
  const [imgError, setImgError] = useState({});

  // ================= FETCH =================
  useEffect(() => {
    if (!symptomId) return;

    const load = async () => {
      try {
        setLoading(true);
        const data = await searchTestsBySymptom(symptomId);
        setTests(Array.isArray(data) ? data : []);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [symptomId]);

  // ================= FILTER =================
  const filteredTests = tests.filter((t) =>
    t?.testName?.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTests.length / testsPerPage);

  const paginatedTests = filteredTests.slice(
    (currentPage - 1) * testsPerPage,
    currentPage * testsPerPage
  );

  // ================= LOADER =================
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-20">

      {/* TITLE */}
      <h2 className="text-center text-2xl font-bold mt-5 text-red-600">
        Tests for {symptom?.name}
      </h2>

      {/* SEARCH */}
      <div className="flex justify-center mt-4 px-3">
        <div className="relative w-full md:w-[400px]">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search test..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>
      </div>

      {/* GRID */}
      <div className="p-3 mt-4 grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-2">

        {paginatedTests.map((t) => {
          const testId = t?.testID || t?.id;

          const inCart = cart.some(
            (item) => Number(item.productId) === Number(testId)
          );

          const originalPrice = Number(t?.testPrice) || 0;
          const sellingPrice = Number(t?.sellingPrice) || originalPrice;
          const discount = originalPrice - sellingPrice;

          // ✅ SAME IMAGE LOGIC AS V2 PAGE
          const imageSrc =
            imgError[testId] || !t?.testImage
              ? DEFAULT_IMAGE
              : `${IMAGE_BASE}${t.testImage}`;

          return (
            <div
              key={testId}
              onClick={() => setSelectedTestId(testId)}
              className="bg-white border rounded-xl shadow-sm p-2 flex flex-col cursor-pointer hover:shadow-md transition"
            >
              {/* IMAGE */}
              <div className="h-[90px] flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
                <img
                  src={imageSrc}
                  alt="test"
                  className="max-h-full max-w-full object-contain"
                  onError={() =>
                    setImgError((prev) => ({
                      ...prev,
                      [testId]: true,
                    }))
                  }
                />
              </div>

              {/* NAME */}
              <p className="text-[12px] mt-2 line-clamp-2 min-h-[32px] font-semibold text-gray-700 text-center">
                {t?.testName}
              </p>

              {/* PRICE */}
              <div className="flex items-center justify-between mt-2">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-green-600">
                    ₹{sellingPrice}
                  </span>

                  {originalPrice > sellingPrice && (
                    <span className="text-[10px] line-through text-gray-400">
                      ₹{originalPrice}
                    </span>
                  )}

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
                          storeId: t?.labId,
                          productName: t?.testName,
                        })
                      : addWithReplaceCheck({
                          productId: testId,
                          categoryId: 2,
                          price: sellingPrice,
                          storeId: t?.labId,
                          productName: t?.testName,
                        });
                  }}
                  className={`px-2.5 py-1 text-[11px] rounded-md font-semibold border
                    ${
                      inCart
                        ? "bg-red-50 text-red-600 border-red-500"
                        : "bg-blue-50 text-blue-600 border-blue-500 hover:bg-blue-100"
                    }`}
                >
                  {inCart ? "Remove" : "Add"}
                </button>
              </div>

              {/* LAB NAME */}
              <p className="text-[10px] text-gray-400 truncate mt-1 text-center">
                {t?.labName}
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
          className="px-3 py-1.5 text-sm rounded-md border bg-white"
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1.5 text-sm rounded-md border ${
              currentPage === i + 1
                ? "bg-red-500 text-white"
                : "bg-white"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="px-3 py-1.5 text-sm rounded-md border bg-white"
        >
          Next
        </button>
      </div>

      {/* MODAL */}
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