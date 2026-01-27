import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL; // ✅ use env

export const fetchMedicineStoresData = async () => {
  try {
    const response = await axios.get(`${BASE_URL}Lab`);

    // ✅ Filter only medicine stores
    const filteredStores = response.data.filter(
      (item) => item.isMedicineStore === true
    );

    return filteredStores.map((item) => {
      // ✅ Original image logic with placeholder
      let imageUrl = "https://placehold.co/400x250?text=No+Image";

      if (item.lab_image?.trim()) {
        const cleanName = item.lab_image.trim().replace(/\s/g, "%20");
        imageUrl = `https://online-tech.in/LabImage/${cleanName}`;
      }

      return {
        id: item.id, // ✅ use id directly
        name: item.lab_name || "Unnamed Store",
        phone: item.phone_no || "N/A",
        image: imageUrl,
      };
    });
  } catch (error) {
    console.error("❌ Error fetching stores:", error);
    return [];
  }
};
