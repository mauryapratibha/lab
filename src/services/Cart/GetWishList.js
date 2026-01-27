// src/api/wishlistAPI.js
import axios from "axios";

export const getWishlistById = async (userId) => {
  try {
    const url = `https://online-tech.in/api/WishlistAPI/GetWishlistById?id=${userId}`;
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
