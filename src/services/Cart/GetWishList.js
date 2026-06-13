// src/api/wishlistAPI.js
import axios from "axios";

// ✅ Sirf .env se URL lega
const API_BASE_URL = process.env.REACT_APP_API_URL;

export const getWishlistById = async (userId) => {
  try {
    const url = `${API_BASE_URL}WishlistAPI/GetWishlistById?id=${userId}`;
    console.log("🌐 Fetching wishlist from:", url);

    const response = await axios.get(url, {
      headers: { Accept: "application/json" },
    });

    console.log("✅ API Response (wishlist):", response.data);
    return response.data; // array return karega
  } catch (error) {
    console.error("❌ Wishlist fetch error:", error);
    throw error;
  }
};