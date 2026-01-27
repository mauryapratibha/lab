import axios from "axios";

const BASE_URL = "https://online-tech.in/api/Medicine";

export const fetchMedicineById = async (medicineId) => {
  try {
    const response = await axios.get(`${BASE_URL}/GetMedicineById?medicineId=${medicineId}`);
    const data = response.data;

    // If the API returns an array, take the first element
    return Array.isArray(data) ? data[0] : data;
  } catch (error) {
    console.error("Error fetching medicine by ID:", error);
    return null;
  }
};
