import { useState, useEffect } from 'react';
import {
  fetchAdminProjects,
  createAdminProject,
  updateAdminProject,
  deleteAdminProject,
} from '../../../services/adminPortfolioApi';

export const useAdminPortfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    fetchAdminProjects()
      .then((list) => {
        if (active) {
          setProjects(list);
          setError('');
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load portfolio projects.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const retryLoad = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  };

  const saveProject = async (formData, editId = null) => {
    if (editId) {
      const updated = await updateAdminProject(editId, formData);
      setProjects((prev) => prev.map((p) => (p._id === editId ? updated : p)));
      return updated;
    }
    const created = await createAdminProject(formData);
    setProjects((prev) => [created, ...prev]);
    return created;
  };

  const removeProject = async (id) => {
    await deleteAdminProject(id);
    setProjects((prev) => prev.filter((p) => p._id !== id));
  };

  const publishedCount = projects.filter((p) => p.isPublished).length;
  const draftCount = projects.length - publishedCount;

  return {
    projects,
    loading,
    error,
    publishedCount,
    draftCount,
    retryLoad,
    saveProject,
    removeProject,
  };
};

