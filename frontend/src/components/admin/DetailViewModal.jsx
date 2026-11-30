import Modal from '../common/Modal';

export default function DetailViewModal({
  isOpen,
  onClose,
  title,
  subtitle,
  fields = [],
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      footer={
        <div className="ui-dialog-actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      }
    >
      <dl className="detail-dl">
        {fields.map((field) => (
          <div key={field.label} className="detail-dl__row">
            <dt>{field.label}</dt>
            <dd>{field.value ?? '—'}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  );
}
