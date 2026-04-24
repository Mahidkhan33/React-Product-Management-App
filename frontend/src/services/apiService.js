import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || '/api'}/products`;

const api = axios.create({
  baseURL: API_URL,
});

export const getProducts = (params) => api.get('', { params });
export const getProductById = (id) => api.get(`/${id}`);
export const createProduct = (data) => api.post('', data);
export const updateProduct = (id, data) => api.put(`/${id}`, data);
export const deleteProduct = (id) => api.delete(`/${id}`);

export default {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
