import api from '../utils/api';

const MULTIPART_CONFIG = {
  headers: { 'Content-Type': 'multipart/form-data' },
};

export const fetchAdminProjects = async () => {
  const { data } = await api.get('/portfolio');
  return data?.data || [];
};

export const createAdminProject = async (formData) => {
  const { data } = await api.post('/portfolio', formData, MULTIPART_CONFIG);
  return data?.data;
};

export const updateAdminProject = async (id, formData) => {
  const { data } = await api.put(`/portfolio/${id}`, formData, MULTIPART_CONFIG);
  return data?.data;
};

export const deleteAdminProject = async (id) => {
  await api.delete(`/portfolio/${id}`);
};

