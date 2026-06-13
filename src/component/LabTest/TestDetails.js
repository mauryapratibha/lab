import React, { useEffect, useState } from "react";
import axios from "axios";
import TestRating from "./TestRating";

import { FaFlask, FaShoppingCart } from "react-icons/fa";

import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { useCartActions } from "../../hooks/useCartActions";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { openCartSlider } from "../../Redux/cartSliderSlice";

export default function TestDetails({ id, onClose }) {
  const { id: paramId } = useParams();
  const finalId = id || paramId;

  const dispatch = useDispatch();

  const [test, setTest] = useState(null);
  const [synonyms, setSynonyms] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = process.env.REACT_APP_API_URL;

  const cart = useSelector((state) => state.cart.items || []);

  const { addWithReplaceCheck, removeItem, LoginPopupComponent } =
    useCartActions();

  /* ================= FETCH TEST ================= */
  useEffect(() => {
    if (!finalId) return;

    const fetchTestDetails = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${API_BASE}MasterAPI/TestMasterByTestId?TestId=${finalId}`
        );

        const testData = Array.isArray(res.data)
          ? res.data[0]
          : res.data;

        setTest(testData || null);

        // ✅ Using env URL for synonyms API
        const synRes = await axios.get(
          `${API_BASE}MasterAPI/TestSynonymsByTestId`,
          {
            params: {
              TestId: finalId,
              page: 1,
              pageSize: 10,
            },
          }
        );

        setSynonyms(synRes?.data?.data || []);
      } catch (err) {
        console.log("❌ TEST DETAILS ERROR:", err);
        setTest(null);
        setSynonyms([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestDetails();
  }, [finalId, API_BASE]);

  // ✅ Image Base URL from env
  const BASE_IMG = API_BASE?.replace('/api/', '');

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!test) return null;

  const productId = Number(test?.testID || test?.id);
  const originalPrice = Number(test?.testPrice) || 0;
  const sellingPrice = Number(test?.sellingPrice) || originalPrice;

  const discountAmount = originalPrice - sellingPrice;

  const discountPercent =
    originalPrice > 0
      ? Math.round((discountAmount / originalPrice) * 100)
      : 0;

  const inCart = cart.some(
    (item) => Number(item.productId) === Number(productId)
  );

  return (
    <>
      {/* OVERLAY */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      {/* DRAWER */}
      <div
        className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-gray-50 z-50 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="bg-white border-b p-4 flex justify-between items-center">
          <h4 className="flex items-center gap-2 font-semibold">
            <FaFlask className="text-red-500" />
            Test Details
          </h4>

          <button onClick={onClose} className="text-2xl">
            ×
          </button>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-white p-4 rounded-xl border">
            <TestRating testId={finalId} />
          </div>

          {test.description && (
            <div className="bg-white p-4 rounded-xl border">
              <h6 className="font-semibold mb-2">Description</h6>
              <p className="text-sm text-gray-600">
                {test.description}
              </p>
            </div>
          )}

          {synonyms.length > 0 && (
            <div className="bg-white p-4 rounded-xl border">
              <h6 className="font-semibold mb-3">
                Related Tests
              </h6>

              <Slider
                {...{
                  dots: false,
                  infinite: synonyms.length > 3,
                  speed: 500,
                  slidesToShow: 2,
                  slidesToScroll: 1,
                  arrows: true,
                  responsive: [
                    {
                      breakpoint: 768,
                      settings: { slidesToShow: 1 },
                    },
                  ],
                }}
              >
                {synonyms.map((s, i) => (
                  <div key={i} className="px-2">
                    <div className="p-3 bg-gray-50 rounded-xl text-center">
                      {s.testImage ? (
                        // ✅ Using env URL for image
                        <img
                          src={`${BASE_IMG}/TestMasterImage/${s.testImage}`}
                          className="h-20 mx-auto object-contain"
                          alt=""
                        />
                      ) : (
                        <FaFlask className="text-gray-400 text-2xl mx-auto" />
                      )}
                      <p className="text-sm mt-2">
                        {s.synonymName}
                      </p>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="border-t bg-white p-4">
          {/* PRICE */}
<div className="flex flex-col">
  <div className="flex items-center gap-1">
    <span className="text-sm font-bold text-green-600">
      ₹{sellingPrice}
    </span>

    <span className="text-[10px] line-through text-gray-400">
      ₹{originalPrice}
    </span>
  </div>

  {discountAmount > 0 && (
    <span className="text-[10px] text-red-500">
      Save ₹{discountAmount}
    </span>
  )}
</div>

          <div className="flex gap-2">
            {/* ADD / REMOVE */}
            <button
              onClick={() => {
                const payload = {
                  productId,
                  categoryId: 2,
                  price: sellingPrice,
                  storeId:
                    Number(test?.labId) ||
                    Number(test?.storeId) ||
                    0,
                  productName: test?.testName || "",
                };

                inCart
                  ? removeItem(payload)
                  : addWithReplaceCheck(payload);
              }}
              className={`flex-1 py-2 rounded-lg font-bold flex items-center justify-center gap-2 ${
                inCart
                  ? "bg-red-500 text-white"
                  : "bg-blue-600 text-white"
              }`}
            >
              <FaShoppingCart />
              {inCart ? "Remove" : "Add"}
            </button>

            {/* VIEW CART */}
            <button
              onClick={() => {
                console.log("🛒 VIEW CART CLICKED");

                if (onClose) onClose();

                setTimeout(() => {
                  console.log("✅ OPEN CART SLIDER");
                  dispatch(openCartSlider());
                }, 100);
              }}
              className="flex-1 py-2 border border-green-600 text-green-600 rounded-lg font-bold"
            >
              View Cart
            </button>
          </div>
        </div>
      </div>

      {LoginPopupComponent}
    </>
  );
}