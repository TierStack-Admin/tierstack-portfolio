import { useState } from 'react';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { useAdminRequests } from './useAdminRequests';
import RequestsToolbar from './RequestsToolbar';
import ServiceRequestsTable from './ServiceRequestsTable';
import InquiriesTable from './InquiriesTable';
import ServiceRequestModal from './ServiceRequestModal';
import InquiryDetailModal from './InquiryDetailModal';

const TableSkeleton = () => (
  <div className="bg-white rounded-2xl border border-outline-variant/20 p-6 space-y-4 animate-pulse">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="h-12 bg-surface-light-gray rounded-xl" />
    ))}
  </div>
);

const AdminRequests = () => {
  const {
    activeTab, statusFilter, items, newCounts, loading, error,
    handleTabChange, handleStatusChange, retryLoad, saveStatus, deleteRecord,
  } = useAdminRequests();

  const [selectedItem, setSelectedItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleSaveStatus = async (id, payload) => {
    const updated = await saveStatus(id, payload);
    setSelectedItem(updated);
    return updated;
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError('');
    try {
      await deleteRecord(deleteTarget._id);
      if (selectedItem?._id === deleteTarget._id) setSelectedItem(null);
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(err.response?.data?.message || 'Failed to delete record.');
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <RequestsToolbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setSelectedItem(null);
          setDeleteError('');
          handleTabChange(tab);
        }}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        newCounts={newCounts}
      />

      {deleteError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
          <span>{deleteError}</span>
          <button type="button" onClick={() => setDeleteError('')} className="text-xs font-semibold underline">
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <TableSkeleton />
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-red-700 font-medium">{error}</p>
          <button
            type="button"
            onClick={retryLoad}
            className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : activeTab === 'requests' ? (
        <ServiceRequestsTable requests={items} onView={setSelectedItem} onDelete={setDeleteTarget} />
      ) : (
        <InquiriesTable inquiries={items} onView={setSelectedItem} onDelete={setDeleteTarget} />
      )}

      {activeTab === 'requests' ? (
        <ServiceRequestModal request={selectedItem} onClose={() => setSelectedItem(null)} onSaveStatus={handleSaveStatus} />
      ) : (
        <InquiryDetailModal inquiry={selectedItem} onClose={() => setSelectedItem(null)} onSaveStatus={handleSaveStatus} />
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title={activeTab === 'requests' ? 'Delete Service Request' : 'Delete Inquiry'}
        message={`Remove submission from "${deleteTarget?.fullName || ''}"? Any attached document will also be deleted permanently.`}
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default AdminRequests;
