/**
 * Header Component
 * Displays app branding, student count badge, and theme toggle.
 * Uses props for theme state and toggle callback.
 */
function Header({ theme, toggleTheme, studentCount }) {
  return (
    <header className="header" id="app-header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo" title="Student Management System">
            SM
          </div>
          <div>
            <h1 className="header-title">Student Management System</h1>
            <p className="header-subtitle">Academic Records Portal</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="header-badge" id="student-count-badge">
            <span className="badge-dot"></span>
            <span>{studentCount} {studentCount === 1 ? 'Student' : 'Students'}</span>
          </div>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            id="theme-toggle-btn"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
