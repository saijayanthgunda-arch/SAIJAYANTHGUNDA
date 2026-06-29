/**
 * Toast Component
 * Renders a stack of toast notifications with auto-dismiss and progress bar.
 * Props: toasts (array), onDismiss (callback)
 * Demonstrates: props, JSX mapping, conditional rendering, event handling
 */
function Toast({ toasts, onDismiss }) {
  if (toasts.length === 0) return null

  const icons = {
    success: '✅',
    error: '🗑️',
    info: 'ℹ️',
  }

  return (
    <div className="toast-container" id="toast-container">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast ${toast.type}`}
          onClick={() => onDismiss(toast.id)}
          role="alert"
          id={`toast-${toast.id}`}
        >
          <div className="toast-icon">
            {icons[toast.type] || 'ℹ️'}
          </div>
          <span className="toast-message">{toast.message}</span>
          <button
            className="toast-dismiss"
            onClick={(e) => {
              e.stopPropagation()
              onDismiss(toast.id)
            }}
            aria-label="Dismiss notification"
          >
            ✕
          </button>
          <div className="toast-progress"></div>
        </div>
      ))}
    </div>
  )
}

export default Toast
