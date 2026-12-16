import api from '../api/api';
export const getAllProductLines = () => api.get('/product-lines/all');
export const createProductLine = data => api.post('/product-lines/save', data);
export const updateProductLine = (id, data) => api.put(`/product-lines/update/${id}`, data);
export const deleteProductLine = id => api.delete(`/product-lines/delete/${id}`);