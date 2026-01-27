// Base URL from environment variable
const API_BASE = process.env.REACT_APP_API_URL;


export const fetchCustomerById = async (id) => {
  try {
    const response = await fetch(`${API_BASE}MasterAPI/GetCustomersById?id=${id}`);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const result = await response.json();
    console.log("Fetch API response:", result);

    if (result.succeeded && result.data) {
      return result.data; 
    } else {
      throw new Error(result.message || "Failed to fetch customer");
    }
  } catch (error) {
    console.error("fetchCustomerById Error:", error);
    throw error;
  }
};

export const updateCustomer = async (formData) => {
  try {
    const response = await fetch(`${API_BASE}MasterAPI/UpdateCustomer`, {
      method: "POST",
      body: formData,
    
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const result = await response.json();
    console.log("Update API response:", result);

    if (result.succeeded) {
      return result.data; 
    } else {
      throw new Error(result.message || "Failed to update customer");
    }
  } catch (error) {
    console.error("updateCustomer Error:", error);
    throw error;
  }
};
