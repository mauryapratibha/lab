import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL;

export const getAllPackages = async () => {
  try {
    const res = await axios.get(`${BASE_URL}Package`);

    const data = res.data || [];

    // 🔥 STRICT FILTER (handles string + boolean both cases)
    return data.filter((pkg) => {
      return (
        (pkg.isActive === true || pkg.isActive === "true") &&
        (pkg.isPopular === true || pkg.isPopular === "true")
      );
    });

  } catch (error) {
    console.log("Package API Error:", error);
    return [];
  }
};