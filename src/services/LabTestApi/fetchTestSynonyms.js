import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL?.replace(/\/+$/, "");

// Function to fetch test synonyms by TestId
export const fetchTestSynonyms = async (testId) => {
  if (!testId) throw new Error("Test ID is required");

  try {
    const res = await axios.get(
      `${BASE_URL}/MasterAPI/TestSynonymsByTestId?TestId=${testId}`
    );

    console.log("API Synonyms Response:", res.data);

    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }

    return [];
  } catch (error) {
    console.error("API Synonyms Error:", error);
    throw error;
  }
};
