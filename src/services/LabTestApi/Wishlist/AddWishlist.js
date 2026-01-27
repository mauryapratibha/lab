const BASE = "https://online-tech.in/api/WishlistAPI";

export const fetchWishlistByCustomer = async (userId) => {
  const res = await fetch(`${BASE}/GetWishlist?userId=${userId}`);
  return res.json();
};

export const addWishlistItem = async (userId, productId) => {
  const res = await fetch(`${BASE}/InsertWishlist`, {
    method: "POST",
    headers: {
      accept: "*/*",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId,
      productId,
      categoryId: 0,
    }),
  });

  return res.json();
};
