/**
 * StudentTable Component
 * Renders student data in a responsive table format (list view).
 * Props: students, onEdit, onDelete, editingId
 * Demonstrates: JSX mapping, props, conditional className, event handling
 */
function StudentTable({ students, onEdit, onDelete, editingId }) {
  const PASS_MARK = 40

  function getMarksType(marks) {
    const num = Number(marks)
    if (num >= 80) return 'excellent'
    if (num >= 70) return 'good'
    if (num >= 40) return 'pass'
    return 'fail'
  }

  return (
    <div className="student-table-container" id="student-table">
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Roll Number</th>
            <th>Marks</th>
            <th>Grade</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => {
            const marksType = getMarksType(student.marks)
            const passed = Number(student.marks) >= PASS_MARK
            const grade = student.grade || { label: 'N/A', type: 'pass' }
            return (
              <tr
                key={student.id}
                className={editingId === student.id ? 'editing' : ''}
                id={`table-row-${student.id}`}
              >
                <td style={{ color: 'var(--text-tertiary)', fontWeight: 600, fontSize: '0.78rem' }}>
                  {index + 1}
                </td>
                <td>
                  <div className="table-student-info">
                    <div
                      className="table-avatar"
                      style={{ background: student.avatarColor }}
                    >
                      {student.initials}
                    </div>
                    <span className="table-name">{student.name}</span>
                  </div>
                </td>
                <td>
                  <span className="table-roll">{student.rollNumber}</span>
                </td>
                <td>
                  <span className={`table-marks ${marksType}`}>
                    {student.marks}
                  </span>
                </td>
                <td>
                  <span className={`table-grade ${grade.type}`}>
                    {grade.label}
                  </span>
                </td>
                <td>
                  <div className={`table-status ${passed ? 'passed' : 'failed'}`}>
                    <span className="table-status-dot"></span>
                    {passed ? 'Pass' : 'Fail'}
                  </div>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="table-action-btn edit"
                      onClick={() => onEdit(student)}
                      title="Edit student"
                    >
                      ✏️
                    </button>
                    <button
                      className="table-action-btn delete"
                      onClick={() => onDelete(student)}
                      title="Delete student"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
