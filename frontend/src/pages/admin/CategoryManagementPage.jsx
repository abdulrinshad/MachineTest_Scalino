import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import menuCategoryService from '../../services/menuCategoryService';
import { useFetch } from '../../hooks/useFetch';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import CategoryFormModal from '../../components/admin/CategoryFormModal';

export default function CategoryManagementPage() {
  const { data, loading, error, refetch } = useFetch(
    menuCategoryService.getMenuCategories,
    { initialData: [] }
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredCategories = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const sorted = [...list].sort((a, b) => (a.Priority ?? 0) - (b.Priority ?? 0));
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sorted;

    return sorted.filter(
      (cat) =>
        (cat.Name || '').toLowerCase().includes(q) ||
        (cat.SubText || '').toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const openCreateModal = () => {
    setEditingCategory(null);
    setModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    setSubmitting(true);
    try {
      if (editingCategory?.Id) {
        await menuCategoryService.updateMenuCategory(payload);
        toast.success('Category updated successfully.');
      } else {
        await menuCategoryService.insertMenuCategory(payload);
        toast.success('Category created successfully.');
      }
      setModalOpen(false);
      setEditingCategory(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to save category.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.Id) return;
    setDeleting(true);
    try {
      await menuCategoryService.deleteMenuCategory(deleteTarget.Id);
      toast.success('Category deleted successfully.');
      setDeleteTarget(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to delete category.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'Name',
      header: 'Category',
      render: (row) => (
        <div className="table-primary-cell">
          <strong>{row.Name}</strong>
          {row.SubText && <span>{row.SubText}</span>}
        </div>
      ),
    },
    {
      key: 'Priority',
      header: 'Priority',
      width: '120px',
      render: (row) => <Badge variant="gold">Priority {row.Priority ?? 0}</Badge>,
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
          <h1>Menu Categories</h1>
          <p>Organize menu collections and their display priority order.</p>
        </div>
        <div className="admin-page-header__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-toolbar__filters">
          <div className="admin-search">
            <Search className="admin-search__icon" size={16} aria-hidden="true" />
            <label htmlFor="category-search" className="sr-only">
              Search categories
            </label>
            <input
              id="category-search"
              type="search"
              className="admin-search__input"
              placeholder="Search categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <span className="admin-toolbar__count">
          {filteredCategories.length}{' '}
          {filteredCategories.length === 1 ? 'category' : 'categories'}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filteredCategories}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No menu categories found"
        emptyDescription="Create your first category to start organizing the café menu."
        emptyAction={
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Category</span>
          </button>
        }
      />

      <CategoryFormModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingCategory(null);
        }}
        onSubmit={handleSave}
        initialData={editingCategory}
        submitting={submitting}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        loading={deleting}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteTarget?.Name}"?`}
      />
    </div>
  );
}
