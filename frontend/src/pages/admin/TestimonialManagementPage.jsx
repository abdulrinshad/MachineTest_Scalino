import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Pencil, Plus, Search, Star, Trash2 } from 'lucide-react';
import testimonialService from '../../services/testimonialService';
import { useFetch } from '../../hooks/useFetch';
import Avatar from '../../components/common/Avatar';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import TestimonialFormModal from '../../components/admin/TestimonialFormModal';

export default function TestimonialManagementPage() {
  const { data, loading, error, refetch } = useFetch(
    testimonialService.getTestimonials,
    { initialData: [] }
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredTestimonials = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;

    return list.filter(
      (item) =>
        (item.CustomerName || '').toLowerCase().includes(q) ||
        (item.Description || '').toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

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
        await testimonialService.updateTestimonial(payload);
        toast.success('Testimonial updated successfully.');
      } else {
        await testimonialService.insertTestimonial(payload);
        toast.success('Testimonial added successfully.');
      }
      setModalOpen(false);
      setEditingItem(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to save testimonial.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.Id) return;
    setDeleting(true);
    try {
      await testimonialService.deleteTestimonial(deleteTarget.Id);
      toast.success('Testimonial deleted successfully.');
      setDeleteTarget(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to delete testimonial.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'CustomerName',
      header: 'Customer',
      render: (row) => (
        <div className="table-thumb-row">
          <Avatar
            name={row.CustomerName}
            path={row.CustomerImagePath || row.CustomerExistingImagePath}
            fallbackText="G"
          />
          <div className="table-primary-cell">
            <strong>{row.CustomerName}</strong>
            {row.Description && <span>{row.Description}</span>}
          </div>
        </div>
      ),
    },
    {
      key: 'Rating',
      header: 'Rating',
      width: '130px',
      render: (row) => {
        const rating = Number(row.Rating) || 0;
        const scale = rating > 5 ? 10 : 5;
        return (
          <Badge variant="gold">
            <Star size={12} fill="currentColor" aria-hidden="true" />
            <span>
              {rating}/{scale}
            </span>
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
          <h1>Testimonials</h1>
          <p>Curate guest stories, ratings, and customer photos.</p>
        </div>
        <div className="admin-page-header__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Testimonial</span>
          </button>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-toolbar__filters">
          <div className="admin-search">
            <Search className="admin-search__icon" size={16} aria-hidden="true" />
            <label htmlFor="testimonial-search" className="sr-only">
              Search testimonials
            </label>
            <input
              id="testimonial-search"
              type="search"
              className="admin-search__input"
              placeholder="Search customer name or review..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <span className="admin-toolbar__count">
          {filteredTestimonials.length}{' '}
          {filteredTestimonials.length === 1 ? 'testimonial' : 'testimonials'}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filteredTestimonials}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No testimonials found"
        emptyDescription="Add a customer testimonial to showcase guest feedback."
        emptyAction={
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Testimonial</span>
          </button>
        }
      />

      <TestimonialFormModal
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
        title="Delete Testimonial"
        message={`Are you sure you want to delete the testimonial from "${deleteTarget?.CustomerName}"?`}
      />
    </div>
  );
}
