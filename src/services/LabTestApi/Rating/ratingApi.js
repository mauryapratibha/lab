import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL;

export const getAllTests = () => {
  return axios.get(`${API_BASE}Lab/GetTestAll`);
};

export const getRatings = (categoryId, productId) => {
  return axios.get(
    `${API_BASE}Rating/GetRatingDetail?CategoryId=${categoryId}&ProductId=${productId}`
  );
};

export const insertRating = (payload) => {
  return axios.post(`${API_BASE}Rating/InsertRating`, payload, {
    headers: { "Content-Type": "application/json" },
  });
};

export const updateRating = (payload) => {
  return axios.post(`${API_BASE}Rating/RatingUpdate`, payload, {
    headers: { "Content-Type": "application/json" },
  });
};

export const deleteRating = (ratingId) => {
  return axios.get(`${API_BASE}Rating/RatingDelete?Id=${ratingId}`);
};
