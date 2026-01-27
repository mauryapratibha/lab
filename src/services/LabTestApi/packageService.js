import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL;

export const getAllPackages = async () => {
  try {
    const res = await axios.get(`${BASE_URL}Package`);
    return res.data || [];
  } catch (error) {
    console.log("Package API Error:", error);
    return [];
  }
};
