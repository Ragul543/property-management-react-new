import axios from 'axios';

const API_BASE = 'http://localhost:8000/api/v1';
const BACKEND_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE,
});

export const propertyApi = {
  list: (params = {}) => api.get('/properties/', { params }),
  get: (id) => api.get(`/properties/${id}`),
  create: (data) => api.post('/properties/', data),
  update: (id, data) => api.put(`/properties/${id}`, data),
  delete: (id) => api.delete(`/properties/${id}`),
  uploadImages: (id, files) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    return api.post(`/properties/${id}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteImage: (propertyId, imageId) =>
    api.delete(`/properties/${propertyId}/images/${imageId}`),
};

export const enquiryApi = {
  create: (data) => api.post('/enquiries/', data),
  list: (params = {}) => api.get('/enquiries/', { params }),
  get: (id) => api.get(`/enquiries/${id}`),
  update: (id, data) => api.put(`/enquiries/${id}`, data),
  delete: (id) => api.delete(`/enquiries/${id}`),
};

export const getImageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${BACKEND_URL}${path}`;
};

export default api;
