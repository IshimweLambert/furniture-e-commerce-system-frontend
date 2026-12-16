import api from '../api/api';
export const getAllSalesOrders = () => api.get('/sales-orders/all');
export const getSalesOrdersByStatus = status => api.get('/sales-orders/by-status', { params: { status } });
export const createSalesOrder = data => api.post('/sales-orders/save', data);
export const getSalesOrder = id => api.get(`/sales-orders/${id}`);
export const changeSalesOrderStatus = (id, status) => api.patch(`/sales-orders/${id}/status`, null, { params: { status } });
export const deleteSalesOrder = id => api.delete(`/sales-orders/delete/${id}`);
export const getSalesOrdersBetween = (start, end) => api.get('/sales-orders/between', { params: { start, end } });
export const getSalesOrderStatsByStatus = () => api.get('/sales-orders/stats/by-status');
