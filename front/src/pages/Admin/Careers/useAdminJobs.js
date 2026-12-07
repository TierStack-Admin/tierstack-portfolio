import { useState, useEffect } from 'react';
import {
  fetchAdminJobs,
  createAdminJob,
  updateAdminJob,
  deleteAdminJob,
} from '../../../services/adminCareersApi';

export const useAdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    fetchAdminJobs()
      .then((list) => {
        if (active) {
          setJobs(list);
          setError('');
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load job postings.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const retryJobs = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  };

  const saveJob = async (payload, editId = null) => {
    if (editId) {
      const updated = await updateAdminJob(editId, payload);
      setJobs((prev) => prev.map((j) => (j._id === editId ? updated : j)));
      return updated;
    }
    const created = await createAdminJob(payload);
    setJobs((prev) => [created, ...prev]);
    return created;
  };

  const removeJob = async (id) => {
    await deleteAdminJob(id);
    setJobs((prev) => prev.filter((j) => j._id !== id));
  };

  return { jobs, loading, error, retryJobs, saveJob, removeJob };
};

