import axios from "axios";

const API_URL = "http://localhost:8084/api/cart";

export const getUserCart = async (userId) => {
  const response = await axios.get(`${API_URL}/${userId}`);
  return response.data;
};

export const getCartCount = async (userId) => {
  const response = await axios.get(`${API_URL}/${userId}`);
  const cart = response.data;

  if (!cart || !cart.items) {
    return 0;
  }

  return cart.items.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );
};

export const addToCart = async (userId, productId, quantity = 1) => {
  const response = await axios.post(`${API_URL}/add`, {
    userId,
    productId,
    quantity,
  });

  return response.data;
};

export const updateCartItem = async (userId, productId, quantity) => {
  const response = await axios.put(`${API_URL}/update`, {
    userId,
    productId,
    quantity,
  });

  return response.data;
};

export const removeFromCart = async (userId, productId) => {
  const response = await axios.delete(
    `${API_URL}/remove/${userId}/${productId}`
  );

  return response.data;
};

export const clearCart = async (userId) => {
  const response = await axios.delete(`${API_URL}/clear/${userId}`);
  return response.data;
};