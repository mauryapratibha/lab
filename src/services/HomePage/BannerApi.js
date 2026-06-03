import axios from "axios";

const BASE_URL = "https://online-tech.in/api/Rating";

export const getAllBanners = async (categoryId) => {
  try {
    const response = await axios.get(`${BASE_URL}/GetAllBanner`);

    const filteredBanners = response.data.filter(
      (item) => item.bannerCategoryId === categoryId
    );

    return filteredBanners;
  } catch (error) {
    console.error("Banner API Error:", error);
    return [];
  }
};