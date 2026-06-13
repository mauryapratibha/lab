import React, { useEffect, useState, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "../../Redux/CartSlice";

import {
  getCartByUserId,
  updateCartOnServer,
} from "../../services/Cart/CartPage";

import PaymentMethod from "./PaymentMethod";
import Slots from "./Slots";

import { useLocationContext } from "../../context/LocationContext";
import { UserContext } from "../../context/UserContext";

import LoginPopup from "../../component/common/LoginPopup";
import { X, Minus, Plus } from "lucide-react";
// import { toast } from "react-toastify";

import fallbackImg from "../assets/logo/appstore.png";
import Address from "../../component/Profile/Address/Index";

export default function CartDrawer({ onClose }) {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items || []
  );

  const [cartId, setCartId] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [showAddressList, setShowAddressList] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const [updatingItemId, setUpdatingItemId] = useState(null);

  const { user } = useContext(UserContext);
  const userId = user?.userId;

  const {
    address,
    loading: locationLoading,
    setAddress,
  } = useLocationContext();

  // ✅ SLOT CONDITION
  const requiresSlot = cartItems.some(
    (item) =>
      Number(item.categoryId) === 2 ||
      Number(item.categoryId) === 3
  );

  /* ================= ADDRESS ================= */

  const handleSelectAddress = (selectedAddress) => {
    setAddress(selectedAddress);
    toast.success("Address selected successfully!");
    setShowAddressList(false);
  };

  /* ================= FETCH CART ================= */

  useEffect(() => {
    if (!userId) {
      setShowPopup(true);
      return;
    }

    setShowPopup(false);

    const fetchCart = async () => {
      try {
        const response = await getCartByUserId(userId);

        const { cartId, items } = response || {};

        setCartId(cartId || 0);
        dispatch(setCart(items || []));
      } catch (err) {
        console.error("❌ FETCH CART ERROR:", err);
      }
    };

    fetchCart();
  }, [dispatch, userId, user]);

  /* ================= TOTAL ================= */

  useEffect(() => {
    const total = cartItems.reduce(
      (sum, i) =>
        sum +
        Number(i.TotalPrice || i.price * i.quantity || 0),
      0
    );

    setTotalAmount(total);
  }, [cartItems]);

  /* ================= CLOSE ================= */

  const handleClose = () => {
    onClose && onClose();
  };

  /* ================= UPDATE QUANTITY FOR PRODUCTS ================= */
  
  const handleUpdateQuantity = async (item, change) => {
    const newQuantity = (item.quantity || 1) + change;
    
    if (newQuantity < 1) {
      await handleRemove(item);
      return;
    }

    setUpdatingItemId(item.productId);

    try {
      const payload = {
        userId,
        productId: item.productId,
        categoryId: item.categoryId,
        totalQuantity: change,
        price: item.price,
        discount: item.discount || 0,
        coupon: "",
      };

      await updateCartOnServer(payload);

      const { items } = await getCartByUserId(userId);
      dispatch(setCart(items || []));
    } catch (err) {
      console.error("❌ UPDATE QUANTITY ERROR:", err);
    } finally {
      setUpdatingItemId(null);
    }
  };

  /* ================= REMOVE ================= */

 const handleRemove = async (item) => {
  try {
    const payload = {
      userId,
      productId: item.productId,
      categoryId: item.categoryId,
      totalQuantity: -1,  // ❌ YAHI PROBLEM HAI
      price: item.price,
      discount: item.discount || 0,
      coupon: "",
    };

    await updateCartOnServer(payload);  // ❌ Ye last item delete nhi kar raha
    const { items } = await getCartByUserId(userId);
    dispatch(setCart(items || []));
  } catch (err) {
    console.error("❌ REMOVE ERROR:", err);
  }
};

  /* ================= GROUP ITEMS ================= */

  const testServices = cartItems.filter(
    (i) => Number(i.categoryId) === 2
  );

  const packages = cartItems.filter(
    (i) => Number(i.categoryId) === 3
  );

  const products = cartItems.filter(
    (i) =>
      Number(i.categoryId) === 1 ||
      (!i.categoryId ||
        (i.categoryId !== 2 && i.categoryId !== 3))
  );

  /* ================= PRODUCT ITEM UI (with increment/decrement) ================= */

  const renderProductItem = (item) => {
    const isUpdating = updatingItemId === item.productId;
    const quantity = item.quantity || 1;

    return (
      <div
        key={`${item.productId}-${item.categoryId}`}
        className="flex items-center gap-2 p-2 bg-white border rounded-lg shadow-sm mb-2"
      >
        <img
          src={
            item.image
              ? item.image.startsWith("http")
                ? item.image
                : `https://www.online-tech.in/TestMasterImage/${item.image}`
              : fallbackImg
          }
          className="w-12 h-12 rounded-md object-cover border"
          alt="item"
          onError={(e) => {
            e.target.src = fallbackImg;
          }}
        />

        <div className="flex-1 min-w-0">
          <h6 className="text-xs font-semibold text-gray-800 truncate">
            {item.name || "Item"}
          </h6>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-[11px] text-gray-500">
              ₹{item.price}
            </span>

            <span className="text-xs font-bold text-green-600">
              ₹{item.TotalPrice || item.price * item.quantity}
            </span>
          </div>

          {/* Increment/Decrement Controls for Products only */}
          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={() => handleUpdateQuantity(item, -1)}
              disabled={isUpdating}
              className={`w-6 h-6 rounded-full flex items-center justify-center 
                ${quantity <= 1 
                  ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                } transition-colors disabled:opacity-50`}
            >
              <Minus size={12} />
            </button>
            
            <span className="text-sm font-semibold min-w-[24px] text-center">
              {isUpdating ? "..." : quantity}
            </span>
            
            <button
              onClick={() => handleUpdateQuantity(item, 1)}
              disabled={isUpdating}
              className="w-6 h-6 rounded-full bg-green-100 text-green-600 hover:bg-green-200 
                transition-colors flex items-center justify-center disabled:opacity-50"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  /* ================= LAB TEST & PACKAGE ITEM UI (with Remove button) ================= */

  const renderServiceItem = (item) => (
    <div
      key={`${item.productId}-${item.categoryId}`}
      className="flex items-center gap-2 p-2 bg-white border rounded-lg shadow-sm mb-2"
    >
      <img
        src={
          item.image
            ? item.image.startsWith("http")
              ? item.image
              : `https://www.online-tech.in/TestMasterImage/${item.image}`
            : fallbackImg
        }
        className="w-12 h-12 rounded-md object-cover border"
        alt="item"
        onError={(e) => {
          e.target.src = fallbackImg;
        }}
      />

      <div className="flex-1 min-w-0">
        <h6 className="text-xs font-semibold text-gray-800 truncate">
          {item.name || "Item"}
        </h6>

        <div className="flex items-center gap-2 mt-1">
          <span className="text-[11px] text-gray-500">
            ₹{item.price}
          </span>

          <span className="text-xs font-bold text-green-600">
            ₹{item.TotalPrice || item.price * item.quantity}
          </span>
        </div>
      </div>

      <button
        onClick={() => handleRemove(item)}
        className="text-[10px] px-2 py-1 bg-red-50 text-red-500 rounded-md"
      >
        Remove
      </button>
    </div>
  );

  const Section = ({ title, children }) => (
    <div className="mb-5">
      <h4 className="text-sm font-bold text-gray-700 mb-2 border-b pb-1">
        {title}
      </h4>
      {children}
    </div>
  );

  /* ================= UI ================= */

  return (
    <>
      {/* OVERLAY */}
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={handleClose}
      />

      {/* DRAWER */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed right-0 top-0 w-[420px] h-full bg-white z-50 flex flex-col"
      >
        {/* HEADER */}
        <div className="p-4 border-b flex items-center justify-between">
          <div>
            <h6 className="text-lg font-semibold">Cart</h6>

            <p className="text-xs text-gray-500">
              {locationLoading ? "Loading..." : address}
            </p>
          </div>

          <button onClick={handleClose}>
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">

          {requiresSlot && <Slots />}

          {cartItems.length === 0 && (
            <div className="text-center text-gray-400 mt-5">
              Your cart is empty
            </div>
          )}

          {/* PRODUCTS SECTION - with increment/decrement */}
          {products.length > 0 && (
            <Section title="Products">
              {products.map(renderProductItem)}
            </Section>
          )}

          {/* LAB TESTS SECTION - with Remove button only */}
          {testServices.length > 0 && (
            <Section title="Lab Tests">
              {testServices.map(renderServiceItem)}
            </Section>
          )}

          {/* PACKAGES SECTION - with Remove button only */}
          {packages.length > 0 && (
            <Section title="Packages">
              {packages.map(renderServiceItem)}
            </Section>
          )}

          {cartItems.length > 0 && (
            <PaymentMethod
              totalAmount={totalAmount}
              cartItems={cartItems}
              userId={userId}
            />
          )}
        </div>
      </div>

      {/* ADDRESS MODAL */}
      {showAddressList && (
        <div className="fixed inset-0 z-[10000] bg-black/50 flex justify-center items-center">
          <div className="bg-white w-[95%] md:w-[700px] rounded-xl p-4 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setShowAddressList(false)}
              className="absolute top-3 right-3"
            >
              <X size={18} />
            </button>

            <Address onSelectAddress={handleSelectAddress} />
          </div>
        </div>
      )}

      {/* LOGIN */}
      <LoginPopup
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
      />
    </>
  );
}