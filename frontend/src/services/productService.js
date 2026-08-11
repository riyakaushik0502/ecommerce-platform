
import axios from "axios";

const API_URL = "http://localhost:8081/products";

// Get featured products
export const getFeaturedProducts = async (page = 0, size = 8) => {
  const response = await axios.get(
    `${API_URL}/featured?page=${page}&size=${size}`
  );

  return response.data;
};

// Get all products
export const getAllProducts = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};

// Get product by ID
export const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);

  return response.data;
};

// Search products
export const searchProducts = async (keyword) => {
  const response = await axios.get(
    `${API_URL}/search?keyword=${encodeURIComponent(keyword)}`
  );

  return response.data;
};

// Get products by category
export const getProductsByCategory = async (category) => {
  const response = await axios.get(
    `${API_URL}/category/${encodeURIComponent(category)}`
  );

  return response.data;
};

