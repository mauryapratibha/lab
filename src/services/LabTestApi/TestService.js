// src/services/TestService.js
import axios from "axios";

const BASE_URL = "https://online-tech.in/api";

// ---------- GET ALL TESTS ----------
export async function fetchAllTests() {
  try {
    const res = await fetch(`${BASE_URL}/Lab/GetTestAll`);
    if (!res.ok) throw new Error("Failed to fetch tests");
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("fetchAllTests error:", err);
    return [];
  }
}

// ---------- GET TEST BY ID ----------
export async function fetchTestDetailsById(testId) {
  try {
    const res = await axios.get(
      `${BASE_URL}/MasterAPI/TestMasterByTestId?TestId=${testId}`
    );

    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data[0];
    }
    return null;
  } catch (error) {
    console.error("fetchTestDetailsById error:", error);
    return null;
  }
}

// ---------- GET SYNONYMS ----------
export async function fetchTestSynonyms(testId) {
  try {
    const res = await axios.get(
      `${BASE_URL}/MasterAPI/GetTestSynonymsByTestId?TestId=${testId}`
    );
    return res.data || [];
  } catch (error) {
    console.error("fetchTestSynonyms error:", error);
    return [];
  }
}
