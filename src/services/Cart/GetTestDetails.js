// /services/cartApi.js

export const getCartByUserId = async (userId) => {
  try {
    const resp = await fetch(
      `https://online-tech.in/api/MasterAPI/GetCartByUserId?userId=${userId}`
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
