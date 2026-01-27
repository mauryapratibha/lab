
export async function getFamilyMembersById(userId) {
  try {
   
    if (!userId) {
      const userData = JSON.parse(localStorage.getItem("medarphaUser"));
      userId = userData?.id || userData?.userId || userData?.UserId || 55; // fallback for testing
    }

    if (!userId) {
      console.error("❌ No userId found in localStorage");
      return [];
    }

    const apiUrl = `https://online-tech.in/api/Customer/GetFamilyMemberByUserId/${userId}`;
    console.log("🌐 Fetching Family Members:", apiUrl);

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("✅ API Response:", data);

    // Handle both array and wrapped formats
    return Array.isArray(data) ? data : data?.data || [];
  } catch (error) {
    console.error("🚨 Error fetching family members:", error);
    return [];
  }
}
