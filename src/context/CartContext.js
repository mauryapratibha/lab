import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  /* ================= LOAD FROM STORAGE ================= */
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  /* ================= SAVE TO STORAGE ================= */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* ================= ADD TO CART ================= */
  const addToCart = async (product) => {
    if (!product) {
      toast.error("Invalid product");
      return;
    }

    const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
    if (!user?.userId) {
      toast.error("Please login first");
      return;
    }

    addProductToCart(product);
  };

  /* ================= CATEGORY DETECTION ================= */
  const getCategoryId = (product) => {
    if (product.testID) return 1;       //  Lab Test
    if (product.medicineId) return 2;   // Medicine
    if (product.packageId) return 3;    //  Package
    return 1;
  };

  /* ================= ADD PRODUCT HELPER ================= */
  const addProductToCart = async (product) => {
    const categoryId = getCategoryId(product);

    const productId =
      product.testID || product.medicineId || product.packageId;

    const price = Number(
      product.testPrice ||
      product.medicinePrice ||
      product.packagePrice
    );

    const storeId = Number(product.labId);

    const exists = cart.find((item) => item.productId === productId);

    let updatedCart;

    if (exists) {
      updatedCart = cart.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
              TotalPrice: (item.quantity + 1) * price,
            }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        {
          productId,
          categoryId,
          name:
            product.testName ||
            product.medicineName ||
            product.packageName,
          quantity: 1,
          price,
          TotalPrice: price,
          labId: storeId, // only for reference
        },
      ];
    }

    setCart(updatedCart);
    toast.success("Added to cart");

    /* ================= API SYNC ================= */
    try {
      const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");

      await axios.post("https://online-tech.in/api/MasterAPI/AddToCart", {
        userId: user?.userId,
        productId,
        categoryId,
        totalQuantity: 1,
        price,
        discount: 0,
        coupon: "",
        storeId,
      });
    } catch (err) {
      console.error("API SYNC ERROR:", err);
    }
  };

  /* ================= TOTALS ================= */
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmount = cart.reduce(
    (sum, i) => sum + Number(i.TotalPrice || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
