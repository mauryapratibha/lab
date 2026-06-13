// /services/cartApi.js

// ✅ Sirf .env se URL lega
const API_BASE_URL = process.env.REACT_APP_API_URL;

export const getCartByUserId = async (userId) => {
  try {
    const resp = await fetch(
      `${API_BASE_URL}MasterAPI/GetCartByUserId?userId=${userId}`
    );

    const text = await resp.text();
    const data = text ? JSON.parse(text) : null;

    if (data?.succeeded && data.data?.length > 0) {
      const itemsJson = data.data[0].itemsJson;
      return JSON.parse(itemsJson);  // return cart items array
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching cart:", error);
    throw error;
  }
};