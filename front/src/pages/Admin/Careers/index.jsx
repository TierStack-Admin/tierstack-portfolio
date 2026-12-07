import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { useAdminJobs } from './useAdminJobs';
import { useAdminApplications } from './useAdminApplications';
import CareersHeader from './CareersHeader';
import JobsTable from './JobsTable';
import JobFormModal from './JobFormModal';
import ApplicationsToolbar from './ApplicationsToolbar';
import ApplicationsTable from './ApplicationsTable';
import ApplicationDetailModal from './ApplicationDetailModal';

const ListSkeleton = () => (
  <div className="bg-white rounded-2xl border border-outline-variant/20 p-6 space-y-4 animate-pulse">
    {[...Array(4)].map((_, i) => <div key={i} className="h-12 bg-surface-light-gray rounded-xl" />)}
  </div>
);

const AdminCareers = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'applications' ? 'applications' : 'jobs';

  const { jobs, loading: jobsLoading, error: jobsError, retryJobs, saveJob, removeJob } = useAdminJobs();
  const {
    applications, statusFilter, jobFilter, pendingCount,
    loading: appsLoading, error: appsError,
    handleStatusChange, handleJobChange, retryApplications,
    saveApplicationStatus, removeApplication,
  } = useAdminApplications();

  const [jobModal, setJobModal] = useState({ open: false, job: null });
  const [selectedApp, setSelectedApp] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleSaveAppStatus = async (appId, status) => {
    const updated = await saveApplicationStatus(appId, status);
    setSelectedApp(updated);
    return updated;
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError('');
    try {
      if (deleteTarget.type === 'job') {
        await removeJob(deleteTarget.item._id);
        retryApplications();
      } else {
        await removeApplication(deleteTarget.item._id);
        if (selectedApp?._id === deleteTarget.item._id) setSelectedApp(null);
      }
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(err.response?.data?.message || 'Delete operation failed.');
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const isLoading = activeTab === 'jobs' ? jobsLoading : appsLoading;
  const activeError = activeTab === 'jobs' ? jobsError : appsError;

  return (
    <div className="space-y-6">
      <CareersHeader
        activeTab={activeTab}
        jobsCount={jobs.length}
        pendingCount={pendingCount}
        onSelectJobs={() => setSearchParams({})}
        onSelectApplications={() => setSearchParams({ tab: 'applications' })}
        onPostJob={() => setJobModal({ open: true, job: null })}
      />

      {activeTab === 'applications' && (
        <ApplicationsToolbar
          statusFilter={statusFilter}
          onStatusChange={handleStatusChange}
          jobFilter={jobFilter}
          onJobChange={handleJobChange}
          jobs={jobs}
        />
      )}

      {deleteError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
          <span>{deleteError}</span>
          <button type="button" onClick={() => setDeleteError('')} className="text-xs font-semibold underline">Dismiss</button>
        </div>
      )}

      {isLoading ? (
        <ListSkeleton />
      ) : activeError ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-red-700 font-medium">{activeError}</p>
          <button type="button" onClick={activeTab === 'jobs' ? retryJobs : retryApplications} className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700">
            Retry
          </button>
        </div>
      ) : activeTab === 'jobs' ? (
        <JobsTable jobs={jobs} onEdit={(job) => setJobModal({ open: true, job })} onDelete={(job) => setDeleteTarget({ type: 'job', item: job })} />
      ) : (
        <ApplicationsTable applications={applications} onView={setSelectedApp} onDelete={(app) => setDeleteTarget({ type: 'app', item: app })} />
      )}

      {jobModal.open && (
        <JobFormModal key={jobModal.job?._id || 'new'} job={jobModal.job} onClose={() => setJobModal({ open: false, job: null })} onSave={saveJob} />
      )}

      {selectedApp && (
        <ApplicationDetailModal key={`${selectedApp._id}-${selectedApp.status}`} application={selectedApp} onClose={() => setSelectedApp(null)} onSaveStatus={handleSaveAppStatus} />
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title={deleteTarget?.type === 'job' ? 'Delete Job Posting' : 'Delete Application'}
        message={
          deleteTarget?.type === 'job'
            ? `Delete "${deleteTarget?.item?.title || ''}"? All linked candidate applications and uploaded resumes will also be permanently deleted.`
            : `Remove application from "${deleteTarget?.item?.fullName || ''}"? The uploaded resume file will also be permanently deleted.`
        }
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default AdminCareers;
