import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL;

// ✅ Safety check
if (!BASE_URL) {
  console.error("❌ REACT_APP_API_URL is not defined in .env");
}

/* ===================== LAB DETAILS ===================== */

// 🔹 Fetch SINGLE lab by ID
export const fetchLabById = async (labId) => {
  try {
    const response = await axios.get(`${BASE_URL}Lab/${labId}`);
    const lab = response.data?.data;

    if (!lab) return null;

    const imageUrl = lab.lab_image
      ? `https://online-tech.in/LabImage/${lab.lab_image
          .trim()
          .replace(/\s/g, "%20")}`
      : "https://placehold.co/400x250?text=No+Image";

    return {
      id: lab.id,
      name: lab.lab_name || "Unnamed Lab",
      phone: lab.phone_no || "N/A",
      email: lab.email || "N/A",
      description: lab.description || "No description",
      address: lab.address || "N/A",
      image: imageUrl,
      rating: lab.rating ?? 4.2, // ⭐ default
    };
  } catch (error) {
    console.error(
      "❌ Error fetching lab by id:",
      error?.response || error?.message
    );
    return null;
  }
};

/* ===================== LAB TESTS ===================== */

// 🔹 Fetch lab tests by lab ID
export const fetchLabTests = async (labId) => {
  try {
    const payload = {
      name: "",
      labId: Number(labId),
      symptomId: 0,
    };

    const response = await axios.post(`${BASE_URL}Lab/TestSearch`, payload);

    if (Array.isArray(response.data?.data)) return response.data.data;
    if (Array.isArray(response.data)) return response.data;
    return [];
  } catch (error) {
    console.error(
      "❌ Error fetching lab tests:",
      error?.response || error?.message
    );
    return [];
  }
};

/* ===================== WISHLIST ===================== */

// 🔹 Fetch wishlist by customer ID
export const fetchWishlistByCustomer = async (customerId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}WishlistAPI/GetWishlistByCustomerId`,
      {
        params: { CustomerId: customerId },
      }
    );

    return response.data?.data || [];
  } catch (error) {
    console.error(
      "❌ Error fetching wishlist:",
      error?.response || error?.message
    );
    return [];
  }
};

// 🔹 Add item to wishlist
export const addWishlistItem = async (payload) => {
  try {
    const response = await axios.post(
      `${BASE_URL}WishlistAPI/InsertWishlist`,
      payload,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error adding wishlist item:",
      error?.response || error?.message
    );
    throw error;
  }
};
