import api from '../api/api';
export const createProductReview = (data, salesOrderId) => api.post('/product-reviews/save', data, { params: { salesOrderId } });
export const getCustomerProductReviews = customerNumber => api.get(`/product-reviews/customer/${customerNumber}`);
export const deleteProductReview = id => api.delete(`/product-reviews/delete/${id}`);