import StudentCard from './StudentCard'
import StudentTable from './StudentTable'

/**
 * StudentList Component
 * Renders the toolbar (search, sort, view toggle) and the student list
 * in either grid or table view based on viewMode.
 * Props: students, totalCount, searchQuery, setSearchQuery, sortBy, setSortBy,
 *        viewMode, setViewMode, onEdit, onDelete, editingId
 * Demonstrates: props, conditional rendering, JSX, event handling
 */
function StudentList({
  students,
  totalCount,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  onEdit,
  onDelete,
  editingId,
}) {
  return (
    <div className="student-list-section" id="student-list-section">
      {/* Toolbar */}
      <div className="list-toolbar">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search by name, roll number, or marks…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="search-input"
          />
        </div>

        <select
          className="toolbar-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          id="sort-select"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name-asc">Name A → Z</option>
          <option value="name-desc">Name Z → A</option>
          <option value="marks-high">Marks ↓ High</option>
          <option value="marks-low">Marks ↑ Low</option>
          <option value="roll-asc">Roll Number</option>
        </select>

        <div className="view-toggle" id="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid view"
          >
            ▦
          </button>
          <button
            className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
            title="Table view"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Result Count */}
      {totalCount > 0 && (
        <div className="result-count" id="result-count">
          Showing <span className="result-highlight">{students.length}</span>{' '}
          of <span className="result-highlight">{totalCount}</span>{' '}
          {totalCount === 1 ? 'student' : 'students'}
          {searchQuery && ` matching "${searchQuery}"`}
        </div>
      )}

      {/* Conditional Rendering: Show content or empty state */}
      {students.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="student-grid" id="student-grid">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onEdit={onEdit}
                onDelete={onDelete}
                isEditing={editingId === student.id}
              />
            ))}
          </div>
        ) : (
          <StudentTable
            students={students}
            onEdit={onEdit}
            onDelete={onDelete}
            editingId={editingId}
          />
        )
      ) : (
        <div className="empty-state" id="empty-state">
          <div className="empty-icon">
            {totalCount === 0 ? '🎓' : '🔍'}
          </div>
          <h3 className="empty-title">
            {totalCount === 0
              ? 'No Students Yet'
              : 'No Matching Results'}
          </h3>
          <p className="empty-desc">
            {totalCount === 0
              ? 'Start by adding your first student using the form on the left. Your data will be saved automatically.'
              : 'Try adjusting your search query or sort criteria to find what you\'re looking for.'}
          </p>
        </div>
      )}
    </div>
  )
}

export default StudentList
