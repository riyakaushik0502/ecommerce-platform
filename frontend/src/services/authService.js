import axios from "axios";

const API_URL = "http://localhost:8082/users";

export const registerUser = async (user) => {
    const response = await axios.post(`${API_URL}/register`, user);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
};