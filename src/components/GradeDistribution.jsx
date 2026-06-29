/**
 * GradeDistribution Component
 * Displays a visual breakdown of grade distribution as horizontal bars.
 * Props: students (array of student objects)
 * Demonstrates: props, derived state, JSX, conditional rendering
 */
function GradeDistribution({ students }) {
  if (students.length === 0) return null

  const grades = [
    { label: 'A+', min: 90, max: 100, cssClass: 'a-plus' },
    { label: 'A', min: 80, max: 89, cssClass: 'a' },
    { label: 'B', min: 70, max: 79, cssClass: 'b' },
    { label: 'C', min: 60, max: 69, cssClass: 'c' },
    { label: 'D', min: 40, max: 59, cssClass: 'd' },
    { label: 'F', min: 0, max: 39, cssClass: 'f' },
  ]

  const distribution = grades.map((g) => ({
    ...g,
    count: students.filter(
      (s) => Number(s.marks) >= g.min && Number(s.marks) <= g.max
    ).length,
  }))

  const maxCount = Math.max(...distribution.map((d) => d.count), 1)

  return (
    <div className="glass-card grade-dist-card" id="grade-distribution">
      <div className="grade-dist-header">
        <div className="grade-dist-icon">📊</div>
        <h3 className="grade-dist-title">Grade Distribution</h3>
      </div>

      <div className="grade-bars">
        {distribution.map((grade) => (
          <div className="grade-bar-row" key={grade.label}>
            <span className="grade-bar-label" style={{ color: `var(--${grade.count > 0 ? 'text-primary' : 'text-tertiary'})` }}>
              {grade.label}
            </span>
            <div className="grade-bar-track">
              <div
                className={`grade-bar-fill ${grade.cssClass}`}
                style={{ width: `${(grade.count / maxCount) * 100}%` }}
              ></div>
            </div>
            <span className="grade-bar-count">{grade.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GradeDistribution
