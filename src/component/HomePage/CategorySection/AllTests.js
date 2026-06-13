import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingCart, FaChartLine } from "react-icons/fa";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { useLocationContext } from "../../../context/LocationContext";
import { useSelector } from "react-redux";
import { useCartActions } from "../../../hooks/useCartActions";
import TestDetails from "../../LabTest/TestDetails";

// ✅ API Base URL from env
const API_BASE_URL = process.env.REACT_APP_API_URL;
const BASE_IMG = API_BASE_URL?.replace('/api/', '').replace(/\/$/, '');

const getImageUrl = (img) => {
  if (!img || img === "" || img === "null" || img === "undefined") {
    return "https://via.placeholder.com/200x200?text=No+Image";
  }
  
  let cleanImg = img.toString().trim();
  
  if (cleanImg.startsWith("http://") || cleanImg.startsWith("https://")) {
    return cleanImg;
  }
  
  cleanImg = cleanImg.replace(/^\/+/, '');
  
  if (cleanImg.includes("TestMasterImage")) {
    return `${BASE_IMG}/${cleanImg}`;
  }
  
  return `${BASE_IMG}/TestMasterImage/${encodeURIComponent(cleanImg)}`;
};

export default function AllTests() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [imageErrors, setImageErrors] = useState({});
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 30;

  // Compare state
  const [showCompare, setShowCompare] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState([]);

  const { coords, selectedCity } = useLocationContext();

  // Cart
  const cart = useSelector((state) => state.cart.items || []);
  const { addWithReplaceCheck, removeItem } = useCartActions();

  // Fetch tests
  useEffect(() => {
    const fetchTests = async () => {
      try {
        setLoading(true);

        // ✅ Using env URL
        const res = await axios.get(
          `${API_BASE_URL}Lab/GetTestAll?pageNumber=1&pageSize=1000`
        );

        const data = res?.data || [];
        const list = Array.isArray(data) ? data : data?.data || [];

        console.log("TOTAL RECORDS =>", list.length);
        
        const noidaTests = list.filter(
          (item) =>
            Number(item.Latitude) > 28 &&
            Number(item.Latitude) < 29 &&
            Number(item.Longnitude) > 77 &&
            Number(item.Longnitude) < 78
        );
        
        console.log("NOIDA TESTS COUNT =>", noidaTests.length);

        setTests(list);
        setCurrentPage(1);
      } catch (err) {
        console.error(err);
        setTests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  // Distance calculation
  const getDistanceKm = (lat1, lon1, lat2, lon2) => {
    if (lat1 == null || lon1 == null || lat2 == null || lon2 == null)
      return 999;

    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    return 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * R;
  };

  // Filter tests by distance
  const filteredTests = tests.filter((t) => {
    const testLat = Number(t.Latitude);
    const testLng = Number(t.Longnitude);

    if (isNaN(testLat) || isNaN(testLng)) return false;

    const sourceLat = selectedCity?.latitude ?? selectedCity?.lat ?? coords?.lat;
    const sourceLng = selectedCity?.longitude ?? selectedCity?.lng ?? coords?.lng;

    if (!sourceLat || !sourceLng) return true;

    const distance = getDistanceKm(
      Number(sourceLat),
      Number(sourceLng),
      testLat,
      testLng
    );

    return distance <= 20;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredTests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTests = filteredTests.slice(startIndex, endIndex);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };

  // Compare functions
  const toggleCompare = (test) => {
    if (selectedForCompare.find(t => t.TestID === test.TestID)) {
      setSelectedForCompare(selectedForCompare.filter(t => t.TestID !== test.TestID));
    } else {
      if (selectedForCompare.length < 4) {
        setSelectedForCompare([...selectedForCompare, test]);
      } else {
        alert("You can compare maximum 4 tests at a time");
      }
    }
  };

  const clearCompare = () => {
    setSelectedForCompare([]);
    setShowCompare(false);
  };

  const removeFromCompare = (testId) => {
    setSelectedForCompare(selectedForCompare.filter(t => t.TestID !== testId));
  };

  // Cart functions
  const isInCart = (testID) =>
    cart.some(
      (i) =>
        Number(i.productId) === Number(testID) && Number(i.categoryId) === 2
    );

  const buildCartItem = (test) => ({
    productId: test.TestID,
    categoryId: 2,
    name: test.TestName,
    price: test.SellingPrice,
    quantity: 1,
    storeId: test.LabId || 0,
  });

  const handleAdd = (test) => addWithReplaceCheck(buildCartItem(test));
  const handleRemove = (test) => removeItem(buildCartItem(test));

  const handleImageError = (testId) => {
    if (!imageErrors[testId]) {
      setImageErrors(prev => ({ ...prev, [testId]: true }));
    }
  };

  // Get all unique parameters from selected tests
  const getAllParameters = () => {
    const parametersSet = new Set();
    selectedForCompare.forEach(test => {
      if (test.Parameters && Array.isArray(test.Parameters)) {
        test.Parameters.forEach(param => {
          if (param.ParameterName) {
            parametersSet.add(param.ParameterName);
          }
        });
      }
    });
    return Array.from(parametersSet);
  };

  const getParameterValue = (test, parameterName) => {
    if (test.Parameters && Array.isArray(test.Parameters)) {
      const param = test.Parameters.find(p => p.ParameterName === parameterName);
      return param ? param.Value || param.Range || "Present" : "—";
    }
    return "—";
  };

  // Location loading
  if (!coords?.lat || !coords?.lng) {
    return (
      <div className="text-center py-10">
        <p>📍 Detecting your location...</p>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 bg-gray-50 min-h-screen">
      {/* Header with Compare Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-red-600">
          All Tests ({filteredTests.length})
        </h2>
        
        <button
          onClick={() => setShowCompare(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200"
          disabled={selectedForCompare.length === 0}
        >
          <FaChartLine size={16} />
          Compare ({selectedForCompare.length})
        </button>
      </div>

      {/* Selected for compare bar */}
      {selectedForCompare.length > 0 && !showCompare && (
        <div className="mb-4 p-3 bg-blue-50 rounded-md border border-blue-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-blue-800">
              Selected for comparison:
            </span>
            <button
              onClick={clearCompare}
              className="text-xs text-red-600 hover:text-red-800"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedForCompare.map(test => (
              <div key={test.TestID} className="flex items-center gap-2 bg-white px-3 py-1 rounded-md border">
                <span className="text-sm">{test.TestName}</span>
                <button
                  onClick={() => removeFromCompare(test.TestID)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTimes size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="text-center py-10">
          <p>Loading tests...</p>
        </div>
      )}

      {/* Grid */}
      <div className="w-full px-2">
        {currentTests.length === 0 && !loading ? (
          <div className="text-center py-10">
            <p className="text-gray-500">No tests found within 20km radius</p>
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-2 place-items-stretch">
            {currentTests.map((test) => {
              const inCart = isInCart(test.TestID);
              const originalPrice = Number(test.TestPrice) || 0;
              const sellingPrice = Number(test.SellingPrice) || originalPrice;
              const discountAmount = originalPrice - sellingPrice;
              const imageUrl = getImageUrl(test.TestImage);
              const hasImageError = imageErrors[test.TestID];
              const isSelected = selectedForCompare.find(t => t.TestID === test.TestID);

              return (
                <div
                  key={test.TestID}
                  className={`bg-white border rounded-md shadow-sm p-2 w-full hover:shadow-lg transition-shadow duration-200 ${
                    isSelected ? 'ring-2 ring-green-500' : ''
                  }`}
                >
                  <div className="relative">
                    <img
                      src={hasImageError ? "https://via.placeholder.com/200x200?text=No+Image" : imageUrl}
                      alt={test.TestName}
                      className="w-full h-40 object-cover rounded"
                      onError={() => handleImageError(test.TestID)}
                      loading="lazy"
                    />
                    <button
                      onClick={() => toggleCompare(test)}
                      className={`absolute top-1 right-1 w-6 h-6 rounded-full text-xs font-bold ${
                        isSelected
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      {isSelected ? '✓' : '+'}
                    </button>
                  </div>

                  <h3 className="text-xs font-semibold text-red-600 mt-1 truncate" title={test.TestName}>
                    {test.TestName}
                  </h3>

                  <div className="flex items-center justify-between mt-1">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-green-600">
                          ₹{sellingPrice}
                        </span>
                        {originalPrice > sellingPrice && (
                          <span className="text-[10px] line-through text-gray-400">
                            ₹{originalPrice}
                          </span>
                        )}
                      </div>
                      {discountAmount > 0 && (
                        <span className="text-[10px] text-red-500">
                          Save ₹{discountAmount}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => inCart ? handleRemove(test) : handleAdd(test)}
                      className={`flex items-center justify-center gap-1 px-3 py-1.5 min-w-[80px] rounded-md text-[12px] font-semibold border transition-colors duration-200
                        ${
                          inCart
                            ? "bg-red-50 text-red-600 border-red-500 hover:bg-red-100"
                            : "bg-blue-100 text-blue-600 border-blue-500 hover:bg-blue-200"
                        }`}
                    >
                      <FaShoppingCart size={10} />
                      {inCart ? "Remove" : "Add"}
                    </button>
                  </div>

                  <p className="text-[10px] text-gray-400 truncate mt-1" title={test.LabName}>
                    {test.LabName}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8 mb-4 flex-wrap">
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className={`px-3 py-2 rounded-md flex items-center gap-1 transition-colors duration-200
              ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
          >
            <FaChevronLeft size={12} />
            Previous
          </button>

          <div className="flex gap-1 flex-wrap">
            {getPageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && goToPage(page)}
                className={`px-3 py-2 rounded-md transition-colors duration-200 min-w-[40px]
                  ${
                    currentPage === page
                      ? "bg-red-600 text-white"
                      : page === '...'
                      ? "bg-gray-100 text-gray-600 cursor-default"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                disabled={page === '...'}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className={`px-3 py-2 rounded-md flex items-center gap-1 transition-colors duration-200
              ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
          >
            Next
            <FaChevronRight size={12} />
          </button>
        </div>
      )}

      {/* Showing info */}
      {!loading && filteredTests.length > 0 && (
        <div className="text-center text-sm text-gray-500 mt-2">
          Showing {startIndex + 1} - {Math.min(endIndex, filteredTests.length)} of {filteredTests.length} tests
        </div>
      )}

      {/* Compare Modal */}
      {showCompare && selectedForCompare.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">Compare Tests</h3>
              <button
                onClick={() => setShowCompare(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={20} />
              </button>
            </div>

            {/* Compare Content */}
            <div className="p-4 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="sticky top-[60px] bg-gray-50">
                  <tr>
                    <th className="border p-3 text-left bg-gray-100 w-48">Parameters</th>
                    {selectedForCompare.map(test => (
                      <th key={test.TestID} className="border p-3 text-left min-w-[200px]">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-red-600">{test.TestName}</h4>
                            <p className="text-xs text-gray-500">{test.LabName}</p>
                            <p className="text-sm text-green-600 font-bold mt-1">
                              ₹{test.SellingPrice || test.TestPrice}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCompare(test.TestID)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <FaTimes size={14} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Basic Info Row */}
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-semibold">Test Type</td>
                    {selectedForCompare.map(test => (
                      <td key={test.TestID} className="border p-3">
                        {test.TestType || "—"}
                       </td>
                    ))}
                   </tr>
                  
                  <tr>
                    <td className="border p-3 font-semibold">Sample Type</td>
                    {selectedForCompare.map(test => (
                      <td key={test.TestID} className="border p-3">
                        {test.SampleType || "—"}
                       </td>
                    ))}
                   </tr>
                  
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-semibold">Fasting Required</td>
                    {selectedForCompare.map(test => (
                      <td key={test.TestID} className="border p-3">
                        {test.IsFasting ? "Yes" : "No"}
                       </td>
                    ))}
                   </tr>
                  
                  <tr>
                    <td className="border p-3 font-semibold">Report Time</td>
                    {selectedForCompare.map(test => (
                      <td key={test.TestID} className="border p-3">
                        {test.ReportTime || "24-48 hours"}
                       </td>
                    ))}
                   </tr>

                  {/* Parameters Section */}
                  {getAllParameters().length > 0 && (
                    <>
                      <tr className="bg-gray-100">
                        <td colSpan={selectedForCompare.length + 1} className="border p-3 font-bold text-center">
                          Test Parameters
                        </td>
                      </tr>
                      {getAllParameters().map(paramName => (
                        <tr key={paramName} className="hover:bg-gray-50">
                          <td className="border p-3 font-semibold">{paramName}</td>
                          {selectedForCompare.map(test => (
                            <td key={test.TestID} className="border p-3 text-sm">
                              {getParameterValue(test, paramName)}
                             </td>
                          ))}
                        </tr>
                      ))}
                    </>
                  )}

                  {/* Price Comparison */}
                  <tr className="bg-gray-100">
                    <td className="border p-3 font-bold">Price Comparison</td>
                    {selectedForCompare.map(test => {
                      const original = Number(test.TestPrice) || 0;
                      const selling = Number(test.SellingPrice) || original;
                      const discount = original - selling;
                      return (
                        <td key={test.TestID} className="border p-3">
                          <div className="space-y-1">
                            <p className="text-sm line-through text-gray-400">₹{original}</p>
                            <p className="text-lg font-bold text-green-600">₹{selling}</p>
                            {discount > 0 && (
                              <p className="text-xs text-red-500">Save ₹{discount}</p>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t p-4 flex justify-end gap-2">
              <button
                onClick={clearCompare}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowCompare(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Test Details Modal */}
      {selectedTestId && (
        <TestDetails
          id={selectedTestId}
          onClose={() => setSelectedTestId(null)}
        />
      )}
    </div>
  );
}