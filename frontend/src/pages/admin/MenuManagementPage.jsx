import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import menuService from '../../services/menuService';
import menuCategoryService from '../../services/menuCategoryService';
import { useFetch } from '../../hooks/useFetch';
import { formatCurrency } from '../../utils/formatCurrency';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import MenuFormModal from '../../components/admin/MenuFormModal';

export default function MenuManagementPage() {
  const menusState = useFetch(menuService.getMenus, { initialData: [] });
  const categoriesState = useFetch(menuCategoryService.getMenuCategories, {
    initialData: [],
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const categories = useMemo(() => {
    const list = Array.isArray(categoriesState.data) ? categoriesState.data : [];
    return [...list].sort((a, b) => (a.Priority ?? 0) - (b.Priority ?? 0));
  }, [categoriesState.data]);

  const categoryNameById = useMemo(() => {
    const map = new Map();
    categories.forEach((cat) => map.set(Number(cat.Id), cat.Name));
    return map;
  }, [categories]);

  const filteredMenus = useMemo(() => {
    const list = Array.isArray(menusState.data) ? menusState.data : [];
    const q = searchQuery.trim().toLowerCase();

    return list.filter((item) => {
      const matchesCategory =
        selectedCategoryId === 'all' ||
        Number(item.CategoryId) === Number(selectedCategoryId);

      const categoryLabel =
        item.CategoryName || categoryNameById.get(Number(item.CategoryId)) || '';

      const matchesSearch =
        !q ||
        (item.Name || '').toLowerCase().includes(q) ||
        (item.Description || '').toLowerCase().includes(q) ||
        (item.TagName || '').toLowerCase().includes(q) ||
        categoryLabel.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [menusState.data, selectedCategoryId, searchQuery, categoryNameById]);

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
        await menuService.updateMenu(payload);
        toast.success('Menu item updated successfully.');
      } else {
        await menuService.insertMenu(payload);
        toast.success('Menu item created successfully.');
      }
      setModalOpen(false);
      setEditingItem(null);
      await menusState.refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to save menu item.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.Id) return;
    setDeleting(true);
    try {
      await menuService.deleteMenu(deleteTarget.Id);
      toast.success('Menu item deleted successfully.');
      setDeleteTarget(null);
      await menusState.refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to delete menu item.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'Name',
      header: 'Menu Item',
      render: (row) => (
        <div className="table-primary-cell">
          <strong>{row.Name}</strong>
          {row.Description && <span>{row.Description}</span>}
        </div>
      ),
    },
    {
      key: 'CategoryName',
      header: 'Category',
      render: (row) => (
        <Badge variant="neutral">
          {row.CategoryName || categoryNameById.get(Number(row.CategoryId)) || '—'}
        </Badge>
      ),
    },
    {
      key: 'Price',
      header: 'Price',
      render: (row) => <strong>{formatCurrency(row.Price)}</strong>,
    },
    {
      key: 'OfferPrice',
      header: 'Offer Price',
      render: (row) =>
        Number(row.OfferPrice) > 0 ? (
          <Badge variant="gold">{formatCurrency(row.OfferPrice)}</Badge>
        ) : (
          '—'
        ),
    },
    {
      key: 'TagName',
      header: 'Tag',
      render: (row) =>
        row.TagName?.trim() ? <Badge variant="warning">{row.TagName}</Badge> : '—',
    },
    {
      key: 'IsActive',
      header: 'Status',
      render: (row) => {
        const active = row.IsActive === true || row.IsActive === 1;
        return (
          <Badge variant={active ? 'success' : 'danger'}>
            {active ? 'Active' : 'Inactive'}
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
          <h1>Menu Management</h1>
          <p>Manage café beverages, dishes, pricing, special offers, and availability.</p>
        </div>
        <div className="admin-page-header__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Menu Item</span>
          </button>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-toolbar__filters">
          <div className="admin-search">
            <Search className="admin-search__icon" size={16} aria-hidden="true" />
            <label htmlFor="admin-menu-search" className="sr-only">
              Search menu items
            </label>
            <input
              id="admin-menu-search"
              type="search"
              className="admin-search__input"
              placeholder="Search items, tags, descriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <label htmlFor="admin-menu-category-filter" className="sr-only">
            Filter by category
          </label>
          <select
            id="admin-menu-category-filter"
            className="admin-filter-select"
            value={selectedCategoryId}
            onChange={(e) => setSelectedCategoryId(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.Id} value={cat.Id}>
                {cat.Name}
              </option>
            ))}
          </select>
        </div>

        <span className="admin-toolbar__count">
          {filteredMenus.length} {filteredMenus.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filteredMenus}
        loading={menusState.loading}
        error={menusState.error}
        onRetry={menusState.refetch}
        emptyTitle="No menu items match your filters"
        emptyDescription="Add a new menu item or clear your current search/category filter."
        emptyAction={
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Menu Item</span>
          </button>
        }
      />

      <MenuFormModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSave}
        categories={categories}
        initialData={editingItem}
        submitting={submitting}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        loading={deleting}
        title="Delete Menu Item"
        message={`Are you sure you want to delete "${deleteTarget?.Name}"?`}
      />
    </div>
  );
}
