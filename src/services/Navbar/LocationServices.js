// src/services/locationService.js

export async function getUserAddressByUserId(userId) {
  const API_URL = `https://online-tech.in/api/Customer/GetUserAddressByUserId/${userId}`;

  try {
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error("Failed to fetch address");
    }

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("User Address API error:", error);
    throw error;
  }
}