import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  fetchServiceRequests,
  fetchInquiries,
  updateServiceRequestStatus,
  updateInquiryStatus,
  deleteServiceRequest,
  deleteInquiry,
} from '../../../services/adminApi';

export const useAdminRequests = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'inquiries' ? 'inquiries' : 'requests';

  const [statusFilter, setStatusFilter] = useState('');
  const [items, setItems] = useState([]);
  const [newCounts, setNewCounts] = useState({ requests: 0, inquiries: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const refreshNewCounts = useCallback(async () => {
    try {
      const [newReqs, newInqs] = await Promise.all([
        fetchServiceRequests('New'),
        fetchInquiries('New'),
      ]);
      setNewCounts({ requests: newReqs.length, inquiries: newInqs.length });
    } catch {
      // Keep existing badge counts if count refresh fails
    }
  }, []);

  useEffect(() => {
    let active = true;
    const fetcher =
      activeTab === 'requests'
        ? fetchServiceRequests(statusFilter)
        : fetchInquiries(statusFilter);

    fetcher
      .then((list) => {
        if (active) {
          setItems(list);
          setError('');
        }
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load records.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeTab, statusFilter, reloadKey]);

  useEffect(() => {
    let active = true;
    Promise.all([fetchServiceRequests('New'), fetchInquiries('New')])
      .then(([newReqs, newInqs]) => {
        if (active) {
          setNewCounts({ requests: newReqs.length, inquiries: newInqs.length });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setLoading(true);
    setError('');
    setStatusFilter('');
    setSearchParams(tab === 'inquiries' ? { tab: 'inquiries' } : {});
  };

  const handleStatusChange = (status) => {
    if (status === statusFilter) return;
    setLoading(true);
    setError('');
    setStatusFilter(status);
  };

  const retryLoad = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  };

  const saveStatus = async (id, payload) => {
    const updated =
      activeTab === 'requests'
        ? await updateServiceRequestStatus(id, payload)
        : await updateInquiryStatus(id, payload);

    setItems((prev) => {
      if (statusFilter && updated.status !== statusFilter) {
        return prev.filter((item) => item._id !== updated._id);
      }
      return prev.map((item) => (item._id === updated._id ? updated : item));
    });
    refreshNewCounts();
    return updated;
  };

  const deleteRecord = async (id) => {
    if (activeTab === 'requests') await deleteServiceRequest(id);
    else await deleteInquiry(id);
    setItems((prev) => prev.filter((item) => item._id !== id));
    refreshNewCounts();
  };

  return {
    activeTab, statusFilter, items, newCounts, loading, error,
    handleTabChange, handleStatusChange, retryLoad, saveStatus, deleteRecord,
  };
};
