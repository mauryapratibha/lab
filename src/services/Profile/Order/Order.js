// src/services/orders.js
import axios from "axios";

const API_URL = "https://online-tech.in/api/Order/ShowOrder";

export const fetchOrders = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}?userId=${userId}&orderId=0`);
    return {
      ok: true,
      data: response.data?.data || [],
    };
  } catch (error) {
    return {
      ok: false,
      error: "Failed to fetch orders",
    };
  }
};
