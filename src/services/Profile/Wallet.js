import axios from "axios";

export const getWalletByCustomerId = async (customerId) => {
  try {
    const response = await axios.get(
      `${process.env.REACT_APP_API_URL}WalletAPI/GetWalletByCustomerId`,
      {
        params: { customerId },
      }
    );

    if (response.data?.succeeded) {
      return response.data.data; // ✅ exact wallet object
    }

    return null;
  } catch (error) {
    console.error(
      "❌ Wallet API Error:",
      error?.response?.data || error.message
    );
    throw error;
  }
};
