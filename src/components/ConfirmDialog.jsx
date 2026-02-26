export default function ConfirmDialog({ studentName, onConfirm, onCancel }) {
    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
            <div className="modal confirm-dialog">
                <div className="confirm-icon">⚠️</div>
                <div className="confirm-title">Delete Student?</div>
                <div className="confirm-message">
                    Are you sure you want to remove <strong style={{ color: 'var(--text-primary)' }}>{studentName}</strong> from the dashboard?
                    <br />This action cannot be undone.
                </div>
                <div className="confirm-actions">
                    <button id="confirm-cancel-btn" className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                    <button id="confirm-delete-btn" className="btn btn-danger" onClick={onConfirm}>
                        🗑️ Yes, Delete
                    </button>
                </div>
            </div>
        </div>
    )
}
