import axios from "axios";

const API = "http://localhost:8081/products";

export const getFeaturedProducts = (page, size) => {
    return axios.get(`${API}/featured?page=${page}&size=${size}`);
};