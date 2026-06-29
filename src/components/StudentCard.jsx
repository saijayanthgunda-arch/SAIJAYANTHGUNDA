/**
 * StudentCard Component
 * Displays a single student record in card format (grid view).
 * Props: student, onEdit, onDelete, isEditing
 * Demonstrates: JSX, props, event handling, conditional rendering
 */
function StudentCard({ student, onEdit, onDelete, isEditing }) {
  const { name, rollNumber, marks, initials, avatarColor } = student
  const grade = student.grade || { label: 'N/A', type: 'pass' }
  const marksNum = Number(marks)

  function getMarksType() {
    if (marksNum >= 80) return 'excellent'
    if (marksNum >= 70) return 'good'
    if (marksNum >= 40) return 'pass'
    return 'fail'
  }

  const marksType = getMarksType()

  return (
    <div
      className={`student-card ${marksType} ${isEditing ? 'editing' : ''}`}
      id={`student-card-${student.id}`}
    >
      <div className="card-top">
        <div className="card-avatar" style={{ background: avatarColor }}>
          {initials}
        </div>
        <span className={`card-grade ${grade.type}`}>
          {grade.label}
        </span>
      </div>

      <div className="card-name">{name}</div>
      <div className="card-roll">Roll: {rollNumber}</div>

      <div className="card-marks-row">
        <span className="card-marks-label">Score</span>
        <span className={`card-marks-value ${marksType}`}>
          {marks}/100
        </span>
      </div>

      <div className="card-marks-bar">
        <div
          className={`card-marks-fill ${marksType}`}
          style={{ width: `${marksNum}%` }}
        ></div>
      </div>

      <div className="card-actions">
        <button
          className="card-action-btn edit"
          onClick={() => onEdit(student)}
          id={`edit-btn-${student.id}`}
          title="Edit student"
        >
          ✏️ Edit
        </button>
        <button
          className="card-action-btn delete"
          onClick={() => onDelete(student)}
          id={`delete-btn-${student.id}`}
          title="Delete student"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  )
}

export default StudentCard
