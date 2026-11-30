import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import teamService from '../../services/teamService';
import { useFetch } from '../../hooks/useFetch';
import Avatar from '../../components/common/Avatar';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import TeamFormModal from '../../components/admin/TeamFormModal';

export default function TeamManagementPage() {
  const { data, loading, error, refetch } = useFetch(teamService.getTeams, {
    initialData: [],
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredTeams = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;

    return list.filter(
      (member) =>
        (member.Name || '').toLowerCase().includes(q) ||
        (member.Designation || '').toLowerCase().includes(q) ||
        (member.SubText || '').toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const openCreateModal = () => {
    setEditingMember(null);
    setModalOpen(true);
  };

  const openEditModal = (member) => {
    setEditingMember(member);
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    setSubmitting(true);
    try {
      if (editingMember?.Id) {
        await teamService.updateTeam(payload);
        toast.success('Team member updated successfully.');
      } else {
        await teamService.insertTeam(payload);
        toast.success('Team member added successfully.');
      }
      setModalOpen(false);
      setEditingMember(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to save team member.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.Id) return;
    setDeleting(true);
    try {
      await teamService.deleteTeam(deleteTarget.Id);
      toast.success('Team member deleted successfully.');
      setDeleteTarget(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to delete team member.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'Name',
      header: 'Team Member',
      render: (row) => (
        <div className="table-thumb-row">
          <Avatar
            name={row.Name}
            path={row.ImagePath || row.ExistingImagePath}
            fallbackText="SC"
          />
          <div className="table-primary-cell">
            <strong>{row.Name}</strong>
            {row.SubText && <span>{row.SubText}</span>}
          </div>
        </div>
      ),
    },
    {
      key: 'Designation',
      header: 'Designation',
      render: (row) => <Badge variant="gold">{row.Designation || 'Staff'}</Badge>,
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
          <h1>Team Management</h1>
          <p>Manage baristas, chefs, and café leadership profiles shown to guests.</p>
        </div>
        <div className="admin-page-header__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Team Member</span>
          </button>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-toolbar__filters">
          <div className="admin-search">
            <Search className="admin-search__icon" size={16} aria-hidden="true" />
            <label htmlFor="team-search" className="sr-only">
              Search team members
            </label>
            <input
              id="team-search"
              type="search"
              className="admin-search__input"
              placeholder="Search name, role, bio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <span className="admin-toolbar__count">
          {filteredTeams.length}{' '}
          {filteredTeams.length === 1 ? 'member' : 'members'}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filteredTeams}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No team members found"
        emptyDescription="Add your first barista or team member to display on the website."
        emptyAction={
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Team Member</span>
          </button>
        }
      />

      <TeamFormModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingMember(null);
        }}
        onSubmit={handleSave}
        initialData={editingMember}
        submitting={submitting}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        loading={deleting}
        title="Delete Team Member"
        message={`Are you sure you want to remove "${deleteTarget?.Name}" from the team?`}
      />
    </div>
  );
}
