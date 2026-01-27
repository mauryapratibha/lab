import axios from "axios";

// ✅ Base URL from environment variable
const API_BASE = process.env.REACT_APP_API_URL;

// ✅ Fetch all active symptoms
export const fetchSymptoms = async () => {
  const url = `${API_BASE}Lab/GetAllSymptoms`; // env variable used

  try {
    const response = await axios.get(url);

    // ✅ Filter only active symptoms
    const symptoms = Array.isArray(response.data)
      ? response.data.filter((item) => item.isactive)
      : [];

    return symptoms;
  } catch (error) {
    console.error("❌ Error fetching symptoms:", error);
    throw new Error("Failed to load symptoms");
  }
};
