import api from '../utils/api';

export const fetchAdminOverviewData = async () => {
  const [projectsRes, jobsRes, applicationsRes, requestsRes, inquiriesRes, blogRes] =
    await Promise.all([
      api.get('/portfolio'),
      api.get('/career'),
      api.get('/career/applications'),
      api.get('/contact/service-requests'),
      api.get('/contact/inquiries'),
      api.get('/blog'),
    ]);

  return {
    projects: projectsRes.data?.data || [],
    jobs: jobsRes.data?.data || [],
    applications: applicationsRes.data?.data || [],
    serviceRequests: requestsRes.data?.data || [],
    inquiries: inquiriesRes.data?.data || [],
    blogPosts: blogRes.data?.data || [],
  };
};

export const fetchOverviewStats = fetchAdminOverviewData;

export const fetchServiceRequests = async (status = '') => {
  const params = status ? { status } : {};
  const { data } = await api.get('/contact/service-requests', { params });
  return data?.data || [];
};

export const updateServiceRequestStatus = async (id, payload) => {
  const { data } = await api.patch(`/contact/service-requests/${id}/status`, payload);
  return data?.data;
};

export const deleteServiceRequest = async (id) => {
  await api.delete(`/contact/service-requests/${id}`);
};

export const fetchInquiries = async (status = '') => {
  const params = status ? { status } : {};
  const { data } = await api.get('/contact/inquiries', { params });
  return data?.data || [];
};

export const updateInquiryStatus = async (id, payload) => {
  const { data } = await api.patch(`/contact/inquiries/${id}/status`, payload);
  return data?.data;
};

export const deleteInquiry = async (id) => {
  await api.delete(`/contact/inquiries/${id}`);
};

