import api from '../utils/api';

export const fetchAdminJobs = async () => {
  const { data } = await api.get('/career');
  return data?.data || [];
};

export const createAdminJob = async (payload) => {
  const { data } = await api.post('/career', payload);
  return data?.data;
};

export const updateAdminJob = async (id, payload) => {
  const { data } = await api.put(`/career/${id}`, payload);
  return data?.data;
};

export const deleteAdminJob = async (id) => {
  await api.delete(`/career/${id}`);
};

export const fetchAdminApplications = async ({ status = '', jobId = '' } = {}) => {
  const params = {};
  if (status) params.status = status;
  if (jobId) params.jobId = jobId;
  const { data } = await api.get('/career/applications', { params });
  return data?.data || [];
};

export const updateAdminApplicationStatus = async (appId, status) => {
  const { data } = await api.patch(`/career/applications/${appId}/status`, { status });
  return data?.data;
};

export const deleteAdminApplication = async (appId) => {
  await api.delete(`/career/applications/${appId}`);
};

