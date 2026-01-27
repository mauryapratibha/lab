import axios from "axios";

const BASE_URL = "https://online-tech.in/api/Medicine";
const IMAGE_BASE_URL = "https://online-tech.in/companymedicineImage/";

/**
 * Fetch medicines by storeId
 * @param {number} storeId
 * @returns {Array}
 */
export const fetchMedicinesByStore = async (storeId) => {
  if (!storeId) {
    console.warn("⚠️ storeId missing");
    return [];
  }

  try {
    const url = `${BASE_URL}/GetMedicineByStore?store=${storeId}`;
    console.log("📡 API CALL:", url);

    const response = await axios.get(url, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("✅ API RESPONSE:", response.data);

    const rawData = Array.isArray(response.data)
      ? response.data
      : Array.isArray(response.data?.data)
      ? response.data.data
      : [];

    const formattedData = rawData.map((item) => ({
      ...item,
      image: item.image
        ? `${IMAGE_BASE_URL}${item.image.trim().replace(/\s/g, "%20")}`
        : "https://placehold.co/100x100?text=No+Image",
    }));

    return formattedData;
  } catch (error) {
    console.error(
      "API ERROR:",
      error?.response?.data || error.message
    );
    return [];
  }
};
