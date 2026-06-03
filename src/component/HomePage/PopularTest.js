// src/components/PopularTests/PopularTests.js

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useCartActions } from "../../hooks/useCartActions";
import { useNavigate } from "react-router-dom";

import { getAllTests } from "../../services/LabTestApi/PopularTest";
import { getRatings } from "../../services/LabTestApi/Rating/ratingApi";

import {
  FaShoppingCart,
  FaStar,
  FaFlask,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import Simmer from "../Loder/Simmer";
import TestDetails from "../LabTest/TestDetails";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";

import "../../index.css";
import { useLocationContext } from "../../context/LocationContext"; // ✅ ADDED

const API_BASE = process.env.REACT_APP_API_URL;
const IMAGE_BASE = API_BASE
  ? API_BASE.replace("/api/", "/") + "TestMasterImage/"
  : "";

export default function PopularTests() {
  const navigate = useNavigate();

  const { coords, selectedCity } = useLocationContext(); // ✅ ADDED

  const cart = useSelector((state) => state.cart.items || []);

  const { addWithReplaceCheck, removeItem, LoginPopupComponent } =
    useCartActions();

  const [tests, setTests] = useState([]);
  const [ratingsMap, setRatingsMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [imgError, setImgError] = useState({});

  // ================= DISTANCE =================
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

        const list =
          res?.data?.data ||
          res?.data?.result ||
          res?.data ||
          [];

        const safeList = Array.isArray(list) ? list : [];

        // ✅ ONLY POPULAR
        const popularTests = safeList.filter(
          (t) => t?.IsPopular || t?.isPopular
        );

        // ✅ LOCATION FILTER (ONLY CHANGE)
        const filtered = popularTests.filter((t) => {
          if (!coords?.lat || !coords?.lng) return false;

          const testLat = Number(t?.Latitude);
          const testLng = Number(t?.Longnitude);

          const hasValidCoords =
            testLat && testLng && testLat !== 0 && testLng !== 0;

          // 🏙️ CITY SELECTED
          if (selectedCity) {
            if (!hasValidCoords) return true;

            const distance = getDistanceKm(
              coords.lat,
              coords.lng,
              testLat,
              testLng
            );

            return distance <= 100;
          }

          // 🌍 LIVE LOCATION
          if (!hasValidCoords) return false;

          const distance = getDistanceKm(
            coords.lat,
            coords.lng,
            testLat,
            testLng
          );

          return distance <= 20;
        });

        setTests(filtered);

        // ================= RATINGS =================
        const ratingsObj = {};

        await Promise.all(
          filtered.map(async (test) => {
            const id = test?.testID || test?.TestID;

            try {
              const ratingRes = await getRatings(2, id);

              const ratingList =
                ratingRes?.data?.data ||
                ratingRes?.data?.Data ||
                ratingRes?.data ||
                [];

              const avg =
                ratingList.length > 0
                  ? ratingList.reduce((sum, r) => {
                      return (
                        sum +
                        (Number(r.ratingpoint) ||
                          Number(r.ratingPoint) ||
                          Number(r.RatingPoint) ||
                          0)
                      );
                    }, 0) / ratingList.length
                  : 0;

              ratingsObj[id] = avg;
            } catch {
              ratingsObj[id] = 0;
            }
          })
        );

        setRatingsMap(ratingsObj);
      } catch (err) {
        console.log(err);
        setTests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, [coords, selectedCity]); // ✅ UPDATED

  // ================= CART =================
  const isInCart = (testID) =>
    cart.some(
      (i) =>
        Number(i.productId) === Number(testID) &&
        Number(i.categoryId) === 2
    );

  const buildCartItem = (test) => {
    const id = test?.testID || test?.TestID;

    const originalPrice =
      Number(test?.testPrice) || Number(test?.TestPrice) || 0;

    const price =
      Number(test?.sellingPrice) ||
      Number(test?.SellingPrice) ||
      originalPrice;

    return {
      productId: id,
      categoryId: 2,
      name: test?.testName || test?.TestName,
      price,
      quantity: 1,
      storeId: test?.labId || test?.LabId || 0,
      originalPrice,
    };
  };

  // ================= RATING =================
  const renderStars = (rating = 0) => {
    const fullStars = Math.floor(rating);

    return [...Array(5)].map((_, i) =>
      i < fullStars ? (
        <FaStar key={i} size={12} color="#ffc107" />
      ) : (
        <FaStar key={i} size={12} color="#ddd" />
      )
    );
  };

  // ================= UI =================
  return (
    <div className="px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">

      <div className="relative mb-6">
        <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
   Popular Tests
</h4>

        <button
          onClick={() => navigate("/all-popular-tests")}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-sm font-semibold text-red-600 hover:underline"
        >
          See All &gt;
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {[...Array(6)].map((_, i) => (
            <Simmer key={i} height="220px" />
          ))}
        </div>
      ) : (
        <div className="relative">

          <button className="custom-prev absolute -left-3 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow">
            <FaChevronLeft />
          </button>

          <button className="custom-next absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow">
            <FaChevronRight />
          </button>

          <Swiper
            modules={[FreeMode, Autoplay, Navigation]}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            freeMode
            slidesPerView="auto"
            spaceBetween={10}
            autoplay={{ delay: 2500 }}
            loop
          >
            {tests.map((test) => {
              const id = test?.testID || test?.TestID;
              const inCart = isInCart(id);

              const sellingPrice =
                Number(test?.sellingPrice) ||
                Number(test?.SellingPrice) ||
                0;

              const originalPrice =
                Number(test?.testPrice) ||
                Number(test?.TestPrice) ||
                sellingPrice;

              return (
                <SwiperSlide key={id} className="!w-[160px]">

                  <div className="bg-white border rounded-lg p-2 h-[220px] flex flex-col hover:shadow-md transition">

                    <div
                      className="h-16 flex items-center justify-center cursor-pointer bg-gray-50 rounded overflow-hidden"
                      onClick={() => setSelectedTestId(id)}
                    >
                      {!imgError[id] && test?.TestImage ? (
                        <img
                          src={`${IMAGE_BASE}${test.TestImage}`}
                          className="h-full w-full object-contain"
                          alt="test"
                          onError={() =>
                            setImgError((p) => ({ ...p, [id]: true }))
                          }
                        />
                      ) : (
                        <div className="w-full h-full"></div>
                      )}
                    </div>

                    <div className="text-[11px] font-medium text-center line-clamp-2 mt-1 px-1">
                      {test?.testName || test?.TestName}
                    </div>

                    <div className="flex justify-center gap-1 mt-1">
                      {renderStars(ratingsMap[id] || 0)}
                    </div>

                    <div className="mt-auto flex justify-between items-end pt-2">

                      <div>
                        <div className="text-sm font-bold">
                          ₹{sellingPrice}
                        </div>

                        {originalPrice > sellingPrice && (
                          <div className="text-[10px] line-through text-gray-400">
                            ₹{originalPrice}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          inCart
                            ? removeItem(buildCartItem(test))
                            : addWithReplaceCheck(buildCartItem(test))
                        }
                        className={`flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold border
                          ${
                            inCart
                              ? "bg-red-50 text-red-600 border-red-500"
                              : "bg-blue-100 text-blue-600 border-blue-500"
                          }`}
                      >
                        <FaShoppingCart size={11} />
                        {inCart ? "Remove" : "Add"}
                      </button>

                    </div>
                  </div>

                </SwiperSlide>
              );
            })}
          </Swiper>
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