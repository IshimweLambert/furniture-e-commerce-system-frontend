import api from '../api/api';
export const getAllShowrooms = () => api.get('/showrooms/all');
export const getFreeShowrooms = () => api.get('/showrooms/free');
export const createShowroom = data => api.post('/showrooms/save', data);
export const updateShowroom = (id, data) => api.put(`/showrooms/update/${id}`, data);
export const deleteShowroom = id => api.delete(`/showrooms/delete/${id}`);