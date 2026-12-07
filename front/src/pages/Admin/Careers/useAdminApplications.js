import { useState, useEffect, useCallback } from 'react';
import {
  fetchAdminApplications,
  updateAdminApplicationStatus,
  deleteAdminApplication,
} from '../../../services/adminCareersApi';

export const useAdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [jobFilter, setJobFilter] = useState('');
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const refreshPendingCount = useCallback(async () => {
    try {
      const pending = await fetchAdminApplications({ status: 'Pending' });
      setPendingCount(pending.length);
    } catch {
      // Retain existing count if background refresh fails
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchAdminApplications({ status: statusFilter, jobId: jobFilter })
      .then((list) => {
        if (active) {
          setApplications(list);
          setError('');
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load applications.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [statusFilter, jobFilter, reloadKey]);

  useEffect(() => {
    let active = true;
    fetchAdminApplications({ status: 'Pending' })
      .then((pending) => {
        if (active) setPendingCount(pending.length);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleStatusChange = (status) => {
    if (status === statusFilter) return;
    setLoading(true);
    setError('');
    setStatusFilter(status);
  };

  const handleJobChange = (jobId) => {
    if (jobId === jobFilter) return;
    setLoading(true);
    setError('');
    setJobFilter(jobId);
  };

  const retryApplications = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
    refreshPendingCount();
  };

  const saveApplicationStatus = async (appId, status) => {
    const updated = await updateAdminApplicationStatus(appId, status);
    setApplications((prev) => {
      if (statusFilter && updated.status !== statusFilter) {
        return prev.filter((item) => item._id !== appId);
      }
      return prev.map((item) => (item._id === appId ? updated : item));
    });
    refreshPendingCount();
    return updated;
  };

  const removeApplication = async (appId) => {
    await deleteAdminApplication(appId);
    setApplications((prev) => prev.filter((item) => item._id !== appId));
    refreshPendingCount();
  };

  return {
    applications,
    statusFilter,
    jobFilter,
    pendingCount,
    loading,
    error,
    handleStatusChange,
    handleJobChange,
    retryApplications,
    saveApplicationStatus,
    removeApplication,
  };
};

