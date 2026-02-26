import { useStudents } from '../context/StudentContext'

const TOAST_ICONS = { success: '✅', error: '🗑️', info: 'ℹ️' }

export default function ToastContainer() {
    const { toasts } = useStudents()

    return (
        <div className="toast-container" aria-live="polite">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast toast-${toast.type}`}>
                    <span className="toast-icon">{TOAST_ICONS[toast.type] || '💬'}</span>
                    <span className="toast-message">{toast.message}</span>
                </div>
            ))}
        </div>
    )
}
