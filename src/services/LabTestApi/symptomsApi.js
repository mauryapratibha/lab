// src/services/LabTestApi/symptomsApi.js

import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL;

export const fetchSymptoms = async () => {
  try {
    const res = await axios.get(`${API_BASE}Lab/GetAllSymptoms`);

    // ✅ always return full data
    return Array.isArray(res.data) ? res.data : [];
  } catch (error) {
    console.error("❌ Error fetching symptoms:", error);
    throw new Error("Failed to load symptoms");
  }
};