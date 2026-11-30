import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import openingHourService from '../../services/openingHourService';
import { useFetch } from '../../hooks/useFetch';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import OpeningHourFormModal from '../../components/admin/OpeningHourFormModal';

export default function OpeningHoursPage() {
  const { data, loading, error, refetch } = useFetch(
    openingHourService.getOpeningHours,
    { initialData: [] }
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const hoursList = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const openCreateModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    setSubmitting(true);
    try {
      if (editingItem?.Id) {
        await openingHourService.updateOpeningHour(payload);
        toast.success('Opening hours updated successfully.');
      } else {
        await openingHourService.insertOpeningHour(payload);
        toast.success('Opening hours added successfully.');
      }
      setModalOpen(false);
      setEditingItem(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to save opening hours.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.Id) return;
    setDeleting(true);
    try {
      await openingHourService.deleteOpeningHour(deleteTarget.Id);
      toast.success('Opening hour entry deleted.');
      setDeleteTarget(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to delete opening hour.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'DayRange',
      header: 'Day Range',
      render: (row) => <strong>{row.DayRange}</strong>,
    },
    {
      key: 'TimeRange',
      header: 'Time Range',
      render: (row) => row.TimeRange || '—',
    },
    {
      key: 'IsClosed',
      header: 'Status',
      width: '140px',
      render: (row) => {
        const isClosed = row.IsClosed === true || row.IsClosed === 1;
        return (
          <Badge variant={isClosed ? 'danger' : 'success'}>
            {isClosed ? 'Closed' : 'Open'}
          </Badge>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '180px',
      render: (row) => (
        <div className="admin-row-actions">
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            onClick={() => openEditModal(row)}
          >
            <Pencil size={14} aria-hidden="true" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--ghost-danger admin-btn--sm"
            onClick={() => setDeleteTarget(row)}
          >
            <Trash2 size={14} aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Opening Hours</h1>
          <p>Manage weekly service schedules and closed days displayed across the site.</p>
        </div>
        <div className="admin-page-header__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Schedule</span>
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={hoursList}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No opening hours configured"
        emptyDescription="Add your café's weekly operating hours."
        emptyAction={
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Schedule</span>
          </button>
        }
      />

      <OpeningHourFormModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSave}
        initialData={editingItem}
        submitting={submitting}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        loading={deleting}
        title="Delete Opening Hours"
        message={`Are you sure you want to delete the schedule for "${deleteTarget?.DayRange}"?`}
      />
    </div>
  );
}
