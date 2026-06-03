// ✅ src/services/profileApi.js
import axios from "axios";

// 🔹 Base API URL from ENV
const BASE_API_URL = process.env.REACT_APP_API_URL;

// 🔹 Master API endpoint
const MASTER_API = `${BASE_API_URL}MasterAPI`;

// 🟢 Get customer by ID
export const getCustomerById = async (userId) => {
  try {
    if (!userId) {
      console.warn("⚠️ userId missing");
      return null;
    }

    const res = await axios.get(`${MASTER_API}/GetCustomersById`, {
      params: { id: userId },
    });

    console.log("📦 RAW API RESPONSE 👉", res);

    // ✅ Safe data extraction (handles nested response)
    const data =
      res?.data?.data ||   // most common case
      res?.data ||         // fallback
      null;

    if (!data) {
      console.warn("⚠️ No customer data found for ID:", userId);
      return null;
    }

    console.log("✅ EXTRACTED DATA 👉", data);

    // ✅ FINAL CLEAN OBJECT (single source of truth)
    return {
      id: data.id || data.Id || userId,

      customerName:
        data.customerName ||
        data.CustomerName ||
        data.name ||
        "",

      emailId:
        data.emailId ||
        data.EmailId ||
        data.email ||
        "",

      phoneNumber:
        data.phoneNumber ||
        data.PhoneNumber ||
        data.phone ||
        "",

      photo:
        data.photo ||
        data.Photo ||
        data.UploadPhoto ||
        "",
    };

  } catch (err) {
    console.error("❌ Error fetching customer by ID:", err);
    return null; // ❗ crash nahi karega UI
  }
};