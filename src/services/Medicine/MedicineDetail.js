import axios from "axios";

// ✅ Get API Base URL from env
const API_BASE_URL = process.env.REACT_APP_API_URL;

export const fetchMedicineById = async (medicineId) => {
  try {
    // ✅ Using env URL
    const response = await axios.get(`${API_BASE_URL}Medicine/GetMedicineById?medicineId=${medicineId}`);
    const data = response.data;

    // If the API returns an array, take the first element
    return Array.isArray(data) ? data[0] : data;
  } catch (error) {
    console.error("Error fetching medicine by ID:", error);
    return null;
  }
};