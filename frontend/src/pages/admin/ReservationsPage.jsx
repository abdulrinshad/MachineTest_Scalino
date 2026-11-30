import { useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Eye, Search, Trash2 } from 'lucide-react';
import reservationService from '../../services/reservationService';
import { useFetch } from '../../hooks/useFetch';
import { formatDate, formatDateTime, formatTimeString } from '../../utils/formatDate';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import DetailViewModal from '../../components/admin/DetailViewModal';

export default function ReservationsPage() {
  const { data, loading, error, refetch } = useFetch(
    reservationService.getReservations,
    { initialData: [] }
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const activeDetailIdRef = useRef(null);

  const filteredReservations = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const sorted = [...list].sort((a, b) => (b.Id ?? 0) - (a.Id ?? 0));
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sorted;

    return sorted.filter(
      (res) =>
        (res.FullName || '').toLowerCase().includes(q) ||
        (res.PhoneNo || '').toLowerCase().includes(q) ||
        (res.Comment || '').toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const handleViewDetails = async (row) => {
    activeDetailIdRef.current = row.Id;
    setSelectedReservation(row);
    try {
      const fresh = await reservationService.getReservationById(row.Id);
      if (fresh && typeof fresh === 'object' && activeDetailIdRef.current === row.Id) {
        setSelectedReservation(fresh);
      }
    } catch {
      // Fall back to already loaded row details if getById fails
    }
  };

  const handleCloseDetails = () => {
    activeDetailIdRef.current = null;
    setSelectedReservation(null);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.Id) return;
    setDeleting(true);
    try {
      await reservationService.deleteReservation(deleteTarget.Id);
      toast.success('Reservation deleted successfully.');
      setDeleteTarget(null);
      await refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to delete reservation.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'FullName',
      header: 'Guest Name',
      render: (row) => (
        <div className="table-primary-cell">
          <strong>{row.FullName || '—'}</strong>
          {row.Comment && <span>{row.Comment}</span>}
        </div>
      ),
    },
    {
      key: 'PhoneNo',
      header: 'Phone',
      render: (row) => row.PhoneNo || '—',
    },
    {
      key: 'Date',
      header: 'Date',
      render: (row) => formatDate(row.Date),
    },
    {
      key: 'Time',
      header: 'Time',
      render: (row) => formatTimeString(row.Time),
    },
    {
      key: 'BookingCount',
      header: 'Guests',
      width: '120px',
      render: (row) => (
        <Badge variant="gold">
          {row.BookingCount ?? 0} {row.BookingCount === 1 ? 'Guest' : 'Guests'}
        </Badge>
      ),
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

  const detailFields = selectedReservation
    ? [
        { label: 'Full Name', value: selectedReservation.FullName },
        { label: 'Phone Number', value: selectedReservation.PhoneNo },
        { label: 'Reservation Date', value: formatDate(selectedReservation.Date) },
        { label: 'Reservation Time', value: formatTimeString(selectedReservation.Time) },
        { label: 'Booking Count', value: selectedReservation.BookingCount },
        { label: 'Comment', value: selectedReservation.Comment || 'No special notes' },
        { label: 'Submitted On', value: formatDateTime(selectedReservation.CreatedOn) },
      ]
    : [];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Reservations</h1>
          <p>Review incoming table bookings submitted through the customer website.</p>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-toolbar__filters">
          <div className="admin-search">
            <Search className="admin-search__icon" size={16} aria-hidden="true" />
            <label htmlFor="reservation-search" className="sr-only">
              Search reservations
            </label>
            <input
              id="reservation-search"
              type="search"
              className="admin-search__input"
              placeholder="Search guest name, phone, notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <span className="admin-toolbar__count">
          {filteredReservations.length}{' '}
          {filteredReservations.length === 1 ? 'reservation' : 'reservations'}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filteredReservations}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No reservations found"
        emptyDescription="Customer table reservations will appear here once submitted."
      />

      <DetailViewModal
        isOpen={Boolean(selectedReservation)}
        onClose={handleCloseDetails}
        title="Reservation Details"
        subtitle={`Booking #${selectedReservation?.Id ?? ''}`}
        fields={detailFields}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        loading={deleting}
        title="Delete Reservation"
        message={`Are you sure you want to delete the reservation for "${deleteTarget?.FullName}"?`}
      />
    </div>
  );
}
