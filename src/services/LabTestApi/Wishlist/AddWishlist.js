// src/services/LabTestApi/Wishlist/AddWishlist.js

const BASE = `${process.env.REACT_APP_API_URL}WishlistAPI`;

export const fetchWishlistByCustomer = async (userId) => {
  const res = await fetch(`${BASE}/GetWishlist?userId=${userId}`);
  return res.json();
};

export const addWishlistItem = async ({ CustomerId, ProductId, CategoryId }) => {
  const res = await fetch(`${BASE}/InsertWishlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: CustomerId,
      productId: ProductId,
      categoryId: CategoryId,
    }),
  });
  return res.json();
};

export const removeWishlistItem = async (userId, productId, categoryId = 0) => {
  const res = await fetch(`${BASE}/DeleteWishlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, productId, categoryId }),
  });
  return res.json();
};
