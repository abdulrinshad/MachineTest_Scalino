import { useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Eye, Search, Trash2 } from 'lucide-react';
import contactService from '../../services/contactService';
import { useFetch } from '../../hooks/useFetch';
import { formatDateTime } from '../../utils/formatDate';
import DataTable from '../../components/common/DataTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import DetailViewModal from '../../components/admin/DetailViewModal';

export default function ContactMessagesPage() {
  const { data, loading, error, refetch } = useFetch(contactService.getContactUs, {
    initialData: [],
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const activeDetailIdRef = useRef(null);

  const filteredMessages = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const sorted = [...list].sort((a, b) => (b.Id ?? 0) - (a.Id ?? 0));
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sorted;

    return sorted.filter(
      (msg) =>
        (msg.Name || '').toLowerCase().includes(q) ||
        (msg.Email || '').toLowerCase().includes(q) ||
        (msg.Message || '').toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const handleViewDetails = async (row) => {
    activeDetailIdRef.current = row.Id;
    setSelectedMessage(row);
    try {
      const fresh = await contactService.getContactUsById(row.Id);
      if (fresh && typeof fresh === 'object' && activeDetailIdRef.current === row.Id) {
        setSelectedMessage(fresh);
      }
    } catch {
      // Fall back to already loaded row details if getById fails
    }
  };

  const handleCloseDetails = () => {
    activeDetailIdRef.current = null;
    setSelectedMessage(null);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.Id) return;
    setDeleting(true);
    try {
      await contactService.deleteContactUs(deleteTarget.Id);
      toast.success('Contact message deleted successfully.');
      setDeleteTarget(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to delete contact message.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'Name',
      header: 'Sender',
      render: (row) => (
        <div className="table-primary-cell">
          <strong>{row.Name || 'Anonymous Guest'}</strong>
          <span>{row.Email || 'No email provided'}</span>
        </div>
      ),
    },
    {
      key: 'Message',
      header: 'Message',
      render: (row) => {
        const text = row.Message || '—';
        return text.length > 90 ? `${text.slice(0, 90)}...` : text;
      },
    },
    {
      key: 'CreatedOn',
      header: 'Received',
      width: '180px',
      render: (row) => formatDateTime(row.CreatedOn),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '185px',
      render: (row) => (
        <div className="admin-row-actions">
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            onClick={() => handleViewDetails(row)}
          >
            <Eye size={14} aria-hidden="true" />
            <span>View</span>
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

  const detailFields = selectedMessage
    ? [
        { label: 'Name', value: selectedMessage.Name || 'Anonymous Guest' },
        { label: 'Email', value: selectedMessage.Email || '—' },
        { label: 'Message', value: selectedMessage.Message || '—' },
        { label: 'Received On', value: formatDateTime(selectedMessage.CreatedOn) },
      ]
    : [];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Contact Messages</h1>
          <p>View and manage inquiries sent through the Contact Us page.</p>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-toolbar__filters">
          <div className="admin-search">
            <Search className="admin-search__icon" size={16} aria-hidden="true" />
            <label htmlFor="contact-search" className="sr-only">
              Search contact messages
            </label>
            <input
              id="contact-search"
              type="search"
              className="admin-search__input"
              placeholder="Search sender, email, message..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <span className="admin-toolbar__count">
          {filteredMessages.length}{' '}
          {filteredMessages.length === 1 ? 'message' : 'messages'}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filteredMessages}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No contact messages found"
        emptyDescription="Messages submitted via the Contact page will appear here."
      />

      <DetailViewModal
        isOpen={Boolean(selectedMessage)}
        onClose={handleCloseDetails}
        title="Contact Inquiry Details"
        subtitle={`Message #${selectedMessage?.Id ?? ''}`}
        fields={detailFields}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        loading={deleting}
        title="Delete Contact Message"
        message={`Are you sure you want to delete this message from "${
          deleteTarget?.Name || 'this sender'
        }"?`}
      />
    </div>
  );
}
