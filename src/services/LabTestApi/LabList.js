import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL;

/* ================= Get LIVE Location ================= */
const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      console.error("❌ Geolocation not supported");
      reject("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        console.log("📍 LIVE Location:");
        console.log("Latitude :", lat);
        console.log("Longitude:", lng);

        resolve({ lat, lng });
      },
      (err) => {
        console.error("❌ Location permission denied:", err.message);
        reject("Location permission denied");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
};

/* ================= Nearby Labs ================= */
export const fetchNearbyLabsData = async (latitude, longitude) => {
  try {
    console.log("📡 API call with:");
    console.log("Latitude :", latitude);
    console.log("Longitude:", longitude);

    const response = await axios.get(`${BASE_URL}Lab/nearbyStores`, {
      params: { latitude, longitude },
    });

    const labsData = response.data?.data;
    if (!Array.isArray(labsData)) return [];

    return labsData.map((lab) => {
      // ✅ Original image logic with placeholder
      let imageUrl = "https://placehold.co/400x250?text=No+Image+Available";

      if (lab.lab_image?.trim()) {
        const cleanName = lab.lab_image.trim().replace(/\s/g, "%20");
        imageUrl = `https://online-tech.in/LabImage/${cleanName}`;
      }

      return {
        id: lab.id,
        name: lab.lab_name || "Unnamed Lab",
        phone: lab.phone_no || "N/A",
        email: lab.email || "N/A",
        description: lab.description || "No description",
        address: lab.address || "N/A",
        latitude: Number(lab.latitude),
        longitude: Number(lab.longnitude),
        distanceKm: lab.distanceKm,
        image: imageUrl,
        isActive: lab.isActive ?? true,
      };
    });
  } catch (error) {
    console.error("❌ Nearby labs error:", error);
    return [];
  }
};

/* ================= UI SAFE FUNCTION ================= */
export const fetchLabsData = async () => {
  try {
    const { lat, lng } = await getCurrentLocation();
    return await fetchNearbyLabsData(lat, lng);
  } catch (error) {
    console.error("❌ Cannot fetch labs without location:", error);
    return [];
  }
};
