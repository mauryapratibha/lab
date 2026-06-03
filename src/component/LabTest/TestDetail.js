import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaFlask,
  FaArrowLeft,
  FaTag,
} from "react-icons/fa";

import { useSelector } from "react-redux";
import { useCartActions } from "../../hooks/useCartActions";

export default function TestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    addWithReplaceCheck,
    removeItem,
    LoginPopupComponent,
  } = useCartActions();

  // ✅ REDUX CART
  const cartItems = useSelector(
    (state) => state.cart.items || []
  );

  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  const API_BASE = process.env.REACT_APP_API_URL;

  const IMAGE_BASE =
    API_BASE.replace("/api/", "/") +
    "TestMasterImage/";

  // ================= FETCH =================
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `${API_BASE}MasterAPI/TestMasterByTestId?TestId=${id}`
        );

        if (
          Array.isArray(res.data) &&
          res.data.length > 0
        ) {
          setTest(res.data[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, API_BASE]);

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ================= NO DATA =================
  if (!test) {
    return (
      <div className="text-center py-10">
        No Data Found
      </div>
    );
  }

  // ================= PRICE =================
  const testPrice =
    Number(test.testPrice || test.TestPrice) || 0;

  const sellingPrice =
    Number(
      test.sellingPrice || test.SellingPrice
    ) || testPrice;

  const discount = testPrice - sellingPrice;

  // ================= TEST ID =================
  const testId = Number(
    test.TestID || test.testID
  );

  // ================= CHECK CART =================
  const inCart = cartItems.some(
    (item) =>
      Number(item.productId) === testId &&
      Number(item.categoryId) === 2
  );

  // ================= BUILD CART ITEM =================
  const buildCartItem = () => ({
    productId: testId,
    categoryId: 2,
    name: test.testName || test.TestName,
    price: sellingPrice,
    discount,
    quantity: 1,
    storeId: test.labId || test.LabId || 0,
    originalPrice: testPrice,
  });

  // ================= ADD =================
  const handleAdd = () => {
    if (!inCart) {
      addWithReplaceCheck(buildCartItem());
    }
  };

  // ================= REMOVE =================
  const handleRemove = () => {
    removeItem(buildCartItem());
  };

 return (
  <div className="min-h-screen bg-gray-100">

 <div className="sticky top-0 z-20 bg-white border-b shadow-sm mt-5">
  <div className="max-w-7xl mx-auto px-3 md:px-5 py-3 flex items-center gap-3">

    {/* BACK BUTTON */}
    <button
      onClick={() => navigate(-1)}
      className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200 transition"
    >
      <FaArrowLeft />
    </button>

    {/* TITLE */}
    <div className="flex flex-col leading-tight">
      <h1 className="text-lg md:text-xl font-bold text-gray-800">
        Test Details
      </h1>

      <p className="text-xs text-gray-500">
        Complete pathology information
      </p>
    </div>

  </div>
</div>

    {/* MAIN */}
    <div className="max-w-7xl mx-auto px-3 md:px-5 py-4">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-4">

          {/* TOP CARD */}
          <div className="bg-white rounded-2xl border shadow-sm p-4">

            <div className="flex flex-col sm:flex-row gap-4">

              {/* IMAGE */}
              <div className="w-full sm:w-36 h-36 bg-red-50 rounded-2xl border flex items-center justify-center overflow-hidden shrink-0">

                {!imgError &&
                (test.testImage ||
                  test.TestImage) ? (
                  <img
                    src={`${IMAGE_BASE}${
                      test.testImage ||
                      test.TestImage
                    }`}
                    alt="test"
                    className="w-full h-full object-cover"
                    onError={() =>
                      setImgError(true)
                    }
                  />
                ) : (
                  <FaFlask className="text-5xl text-red-300" />
                )}

              </div>

              {/* INFO */}
              <div className="flex-1 min-w-0">

                {/* BADGES */}
                <div className="flex flex-wrap gap-2 mb-3">

                  {(test.departmentName ||
                    test.DepartmentName) && (
                    <span className="px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs font-semibold">
                      {test.departmentName ||
                        test.DepartmentName}
                    </span>
                  )}

                  {(test.categoryName ||
                    test.CategoryName) && (
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold">
                      {test.categoryName ||
                        test.CategoryName}
                    </span>
                  )}

                  {(test.sampleName ||
                    test.SampleName) && (
                    <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-xs font-semibold">
                      {test.sampleName ||
                        test.SampleName}
                    </span>
                  )}

                </div>

                {/* TITLE */}
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 leading-snug break-words">
                  {test.testName ||
                    test.TestName}
                </h2>

                {/* LAB */}
                <p className="text-sm text-gray-500 mt-2">
                  {test.lab_name ||
                    test.LabName}
                </p>

                {/* CODE */}
                <p className="text-xs text-gray-400 mt-1 break-all">
                  Code :
                  {" "}
                  {test.testCode ||
                    test.TestCode}
                </p>

                {/* PRICE */}
              <div className="mt-4 flex flex-wrap items-center gap-3">

  <div className="text-3xl font-bold text-red-600">
    ₹{sellingPrice}
  </div>

  <div className="text-lg line-through text-gray-400">
    ₹{testPrice}
  </div>

  {discount > 0 && (
    <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
      Save ₹{discount}
    </div>
  )}

</div>

                {/* BUTTON */}
                <button
                  onClick={() =>
                    inCart
                      ? handleRemove()
                      : handleAdd()
                  }
                  className={`mt-5 px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition text-sm
                  ${
                    inCart
                      ? "bg-red-100 text-red-700 border border-red-500 hover:bg-red-200"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  <FaShoppingCart />

                  {inCart
                    ? "Remove from Cart"
                    : "Add to Cart"}
                </button>

              </div>

            </div>

          </div>

          {/* DETAILS */}
          <div className="bg-white rounded-2xl border shadow-sm p-4">

            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Test Information
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

              <Info
                label="Method"
                value={
                  test.methodName ||
                  test.MethodName
                }
              />

              <Info
                label="Unit"
                value={
                  test.unitName ||
                  test.UnitName
                }
              />

              <Info
                label="Format"
                value={
                  test.formatName ||
                  test.FormatName
                }
              />

              <Info
                label="Synonym"
                value={
                  test.synonymName ||
                  test.SynonymName
                }
              />

              <Info
                label="Symptom"
                value={
                  test.symtomName ||
                  test.SymtomName
                }
              />

              <Info
                label="Fasting"
                value={
                  test.isFasting ||
                  test.IsFasting
                    ? "Required"
                    : "Not Required"
                }
              />

              <Info
                label="Status"
                value={
                  test.isActive ||
                  test.IsActive
                    ? "Active"
                    : "Inactive"
                }
              />

            </div>

          </div>

          {/* DESCRIPTION */}
          {(test.description ||
            test.Description) && (
            <div className="bg-white rounded-2xl border shadow-sm p-4">

              <h3 className="text-lg font-bold text-gray-800 mb-3">
                About Test
              </h3>

              <p className="text-sm text-gray-600 leading-7 break-words">
                {test.description ||
                  test.Description}
              </p>

            </div>
          )}

        </div>

        {/* RIGHT SIDE */}
        <div className="lg:sticky lg:top-20 h-fit">

          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

            {/* TOP */}
            <div className="bg-red-500 text-white p-4">

              <h3 className="flex items-center gap-2 text-lg font-bold">
                <FaTag />
                Book Test
              </h3>

            </div>

            {/* BODY */}
            <div className="p-4">

              <div className="bg-red-50 border border-red-100 rounded-2xl p-4">

                <p className="text-xs text-gray-500">
                  Final Price
                </p>

                <div className="text-4xl font-bold text-red-600 mt-1">
                  ₹{sellingPrice}
                </div>

                {testPrice > sellingPrice && (
                  <div className="text-sm text-gray-400 line-through mt-1">
                    ₹{testPrice}
                  </div>
                )}

                {discount > 0 ? (
                  <div className="mt-2 text-green-600 font-semibold text-sm">
                    You Save ₹{discount} (
                    {Math.round(
                      (discount /
                        testPrice) *
                        100
                    )}
                    % OFF)
                  </div>
                ) : (
                  <div className="mt-2 text-gray-500 text-sm">
                    No Discount Available
                  </div>
                )}

              </div>

              {/* BUTTON */}
              <button
                onClick={() =>
                  inCart
                    ? handleRemove()
                    : handleAdd()
                }
                className={`w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition
                ${
                  inCart
                    ? "bg-red-100 text-red-700 border border-red-500 hover:bg-red-200"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                <FaShoppingCart />

                {inCart
                  ? "Remove from Cart"
                  : "Add to Cart"}
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

    {LoginPopupComponent}
  </div>
);
}

// ================= INFO =================
function Info({ label, value }) {
  return (
    <div className="bg-gray-50 p-3 rounded-lg">
      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className="font-medium text-gray-800">
        {value || "-"}
      </p>
    </div>
  );
}