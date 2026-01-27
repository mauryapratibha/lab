import axios from "axios";

const BASE_URL = "https://online-tech.in/api";

// Fetch payment methods
export const getPaymentMethods = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/PaymentMethod/GetPaymentMethod`);
    return Array.isArray(res.data) ? res.data.filter((m) => m.isActive) : [];
  } catch (err) {
    console.error("getPaymentMethods Error:", err);
    throw err;
  }
};

// Fetch wallet balance by customer ID
export const getWalletBalance = async (customerId) => {
  try {
    const res = await axios.get(`${BASE_URL}/WalletAPI/GetWalletByCustomerId`, {
      params: { customerId },
    });
    return res.data?.data?.currentBalance || 0;
  } catch (err) {
    console.error("getWalletBalance Error:", err);
    return 0;
  }
};

// Place order
export const placeOrder = async (orderPayload) => {
  try {
    const res = await axios.post(`${BASE_URL}/Order/InsertOrderItem`, orderPayload);
    return res.data;
  } catch (err) {
    console.error("placeOrder Error:", err);
    throw err;
  }
};
