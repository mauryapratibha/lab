// src/services/locationService.js

export async function getAddressFromCoordinates(lat, lng) {
  const API_URL = `https://online-tech.in/get-address?lat=${lat}&lng=${lng}`;

  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (data && data.address) {
      let full = data.address;
      let parts = full.split(",").map((p) => p.trim());

      // Remove city + state + pin
      const areaAndStreet = parts.slice(0, parts.length - 2).join(", ");
      return areaAndStreet;
    }

    throw new Error("Address not found");
  } catch (error) {
    console.error("API error:", error);
    throw new Error("Failed to fetch address");
  }
}
