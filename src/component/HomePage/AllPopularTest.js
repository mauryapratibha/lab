// src/components/PopularTests/PopularTests.js

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useCartActions } from "../../hooks/useCartActions";
import { useNavigate } from "react-router-dom";

import { getAllTests } from "../../services/LabTestApi/PopularTest";
import { getRatings } from "../../services/LabTestApi/Rating/ratingApi";

import { FaShoppingCart, FaStar, FaFlask } from "react-icons/fa";
import { useLocationContext } from "../../context/LocationContext";
import Simmer from "../Loder/Simmer";
import TestDetails from "../LabTest/TestDetails";

const API_BASE = process.env.REACT_APP_API_URL;
const IMAGE_BASE = API_BASE.replace("/api/", "/") + "TestMasterImage/";

export default function PopularTests() {

  const navigate = useNavigate();

  const { coords, selectedCity } = useLocationContext(); // ✅ FIXED

  const cart = useSelector((state) => state.cart.items || []);

  const {
    addWithReplaceCheck,
    removeItem,
    LoginPopupComponent,
  } = useCartActions();

  const [tests, setTests] = useState([]);
  const [ratingsMap, setRatingsMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [imgError, setImgError] = useState({});

  // ================= DISTANCE FUNCTION =================
  const getDistanceKm = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return 999;

    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    return 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * R;
  };

  // ================= FETCH =================
  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await getAllTests(1, 50);
        const list = res?.data?.data || res?.data || [];

        const popularTests = list.filter(
          (t) => t.IsPopular || t.isPopular
        );

        // ✅ LOCATION FILTER (MAIN FIX)
        const filtered = popularTests.filter((t) => {
          if (!coords?.lat || !coords?.lng) return true;

          const distance = getDistanceKm(
            coords.lat,
            coords.lng,
            Number(t.Latitude),
            Number(t.Longnitude)
          );

          return distance <= 50; // 🔥 range increase kiya
        });

        console.log("📍 Current Coords:", coords);
        console.log("🧪 Filtered Tests:", filtered);

        setTests(filtered);

        const ratingsObj = {};

        await Promise.all(
          filtered.map(async (test) => {
            const id = test.testID || test.TestID;

            try {
              const ratingRes = await getRatings(2, id);

              const ratingList = Array.isArray(ratingRes.data)
                ? ratingRes.data
                : Array.isArray(ratingRes.data?.data)
                ? ratingRes.data.data
                : Array.isArray(ratingRes.data?.Data)
                ? ratingRes.data.Data
                : [];

              const avg =
                ratingList.length > 0
                  ? ratingList.reduce(
                      (sum, r) =>
                        sum +
                        (Number(r.ratingpoint) ||
                          Number(r.ratingPoint) ||
                          Number(r.RatingPoint) ||
                          0),
                      0
                    ) / ratingList.length
                  : 0;

              ratingsObj[id] = avg;
            } catch {
              ratingsObj[id] = 0;
            }
          })
        );

        setRatingsMap(ratingsObj);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, [coords]); // ✅ IMPORTANT

  // ================= CART =================
  const isInCart = (testID) =>
    cart.some(
      (i) =>
        Number(i.productId) === Number(testID) &&
        Number(i.categoryId) === 2
    );

  const buildCartItem = (test) => {
    const id = test.testID || test.TestID;

    const originalPrice =
      Number(test.testPrice) || Number(test.TestPrice) || 0;

    const price =
      Number(test.sellingPrice) ||
      Number(test.SellingPrice) ||
      originalPrice;

    const discount = originalPrice - price;

    return {
      productId: id,
      categoryId: 2,
      name: test.testName || test.TestName,
      price,
      discount,
      quantity: 1,
      storeId: test.labId || test.LabId || 0,
      originalPrice,
    };
  };

  const handleAdd = (test) =>
    addWithReplaceCheck(buildCartItem(test));

  const handleRemove = (test) =>
    removeItem(buildCartItem(test));

  // ================= RATING =================
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.5;

    return [...Array(5)].map((_, i) => {
      if (i < fullStars)
        return <FaStar key={i} size={12} color="#ffc107" />;
      if (i === fullStars && hasHalf)
        return (
          <FaStar key={i} size={12} color="#ffc107" style={{ opacity: 0.5 }} />
        );
      return <FaStar key={i} size={12} color="#ddd" />;
    });
  };

  // ================= UI =================
  return (
    <div className="px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">
       <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
     All Popular Tests
  </h4>
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {[...Array(6)].map((_, i) => (
            <Simmer key={i} height="220px" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">

          {tests.map((test) => {
            const id = test.testID || test.TestID;
            const inCart = isInCart(id);

            const sellingPrice =
              Number(test.sellingPrice) ||
              Number(test.SellingPrice) ||
              0;

            const originalPrice =
              Number(test.testPrice) ||
              Number(test.TestPrice) ||
              sellingPrice;

            return (
              <div key={id} className="flex flex-col bg-white border rounded-lg p-2 h-[200px] hover:shadow-md transition">

                <div
                  className="h-14 flex items-center justify-center cursor-pointer"
                  onClick={() => setSelectedTestId(id)}
                >
                  {!imgError[id] &&
                  test.TestImage &&
                  test.TestImage !== "null" &&
                  test.TestImage !== "" ? (
                    <img
                      src={`${IMAGE_BASE}${test.TestImage}`}
                      className="h-full object-contain"
                      alt="test"
                      onError={() =>
                        setImgError((prev) => ({
                          ...prev,
                          [id]: true,
                        }))
                      }
                    />
                  ) : (
                    <div className="flex flex-col items-center text-gray-400">
                      <FaFlask size={24} className="text-red-400" />
                      <span className="text-[9px]">No Image</span>
                    </div>
                  )}
                </div>

                <div
                  className="text-[11px] text-center line-clamp-2 cursor-pointer hover:text-red-500"
                  onClick={() => setSelectedTestId(id)}
                >
                  {test.testName || test.TestName}
                </div>

                <div className="flex justify-center items-center gap-1">
                  {renderStars(ratingsMap[id] || 0)}
                </div>

                <div className="mt-auto flex justify-between items-center">

                  <div className="flex flex-col leading-tight">
                    <span className="text-[12px] font-bold text-gray-800">
                      ₹{sellingPrice}
                    </span>

                    {originalPrice > sellingPrice && (
                      <span className="text-[10px] line-through text-gray-400">
                        ₹{originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      inCart ? handleRemove(test) : handleAdd(test)
                    }
                    className={`flex items-center justify-center gap-1 px-3 py-1.5 min-w-[80px] rounded-md text-[12px] font-semibold border
                      ${
                        inCart
                          ? "bg-red-50 text-red-600 border-red-500"
                          : "bg-green-50 text-green-600 border-green-500"
                      }`}
                  >
                    <FaShoppingCart size={13} />
                    {inCart ? "Remove" : "Add"}
                  </button>

                </div>
              </div>
            );
          })}

        </div>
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