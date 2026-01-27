// ✅ src/services/profileApi.js
import axios from "axios";

// 🔹 Base API URL from ENV
const BASE_API_URL = process.env.REACT_APP_API_URL;

// 🔹 Master API endpoint
const MASTER_API = `${BASE_API_URL}MasterAPI`;

// 🟢 Get customer by ID
export const getCustomerById = async (userId) => {
  try {
    const res = await axios.get(
      `${MASTER_API}/GetCustomersById`,
      {
        params: { id: userId },
      }
    );

    if (res.data?.data) {
      const data = res.data.data;

      return {
        id: data.id || userId,
        customerName: data.customerName || data.name || "",
        emailId: data.emailId || data.email || "",
        phoneNumber: data.phoneNumber || data.phone || "",
      };
    } else {
      console.warn("⚠️ No customer data found for ID:", userId);
      return null;
    }
  } catch (err) {
    console.error("❌ Error fetching customer by ID:", err);
    throw err;
  }
};
