/**
 * ConfirmModal Component
 * A premium confirmation dialog for deleting a student record.
 * Props: student, onConfirm, onCancel
 * Demonstrates: props, event handling, conditional rendering
 */
function ConfirmModal({ student, onConfirm, onCancel }) {
  return (
    <div
      className="modal-overlay"
      onClick={onCancel}
      id="delete-modal-overlay"
    >
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        id="delete-modal"
      >
        <div className="modal-icon">⚠️</div>

        <h3 className="modal-title" id="modal-title">
          Delete Student Record?
        </h3>

        <p className="modal-message">
          Are you sure you want to permanently remove{' '}
          <span className="modal-student-name">{student.name}</span>{' '}
          (Roll: {student.rollNumber}) from the system? This action cannot be undone.
        </p>

        <div className="modal-actions">
          <button
            className="modal-btn cancel"
            onClick={onCancel}
            id="modal-cancel-btn"
          >
            Cancel
          </button>
          <button
            className="modal-btn confirm"
            onClick={onConfirm}
            id="modal-confirm-btn"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
