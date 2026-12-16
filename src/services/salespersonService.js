import api from '../api/api';
export const getAllSalespersons = () => api.get('/salespersons/all');
export const getSalesperson = id => api.get(`/salespersons/${id}`);
export const createSalesperson = data => api.post('/salespersons/save', data);
export const updateSalesperson = (id, data) => api.put(`/salespersons/update/${id}`, data);
export const deleteSalesperson = id => api.delete(`/salespersons/delete/${id}`);
export const addProductLine = (salespersonId, productLineId) => api.put(`/salespersons/${salespersonId}/product-lines/${productLineId}`);
export const changeSalespersonShowroom = (id, showroomNumber) => api.patch(`/salespersons/${id}/showroom`, null, { params: { showroomNumber } });