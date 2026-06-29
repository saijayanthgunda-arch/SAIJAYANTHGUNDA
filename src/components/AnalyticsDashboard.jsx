/**
 * AnalyticsDashboard Component
 * Displays rich analytics with SVG donut charts, stat cards,
 * and a staggered layout with visuals arranged up and down.
 * Props: analytics (computed analytics object)
 * Demonstrates: props, conditional rendering, JSX, SVG
 */
function AnalyticsDashboard({ analytics }) {
  const {
    total,
    passed,
    failed,
    average,
    highest,
    topper,
    passPercentage,
    failPercentage,
    gradeDistribution,
  } = analytics

  // SVG donut helper
  const DONUT_SIZE = 120
  const STROKE = 10
  const RADIUS = (DONUT_SIZE - STROKE) / 2
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS

  function DonutChart({ percentage, color, gradientId, label, sublabel, icon }) {
    const offset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE
    return (
      <div className="donut-chart-wrapper">
        <svg
          width={DONUT_SIZE}
          height={DONUT_SIZE}
          viewBox={`0 0 ${DONUT_SIZE} ${DONUT_SIZE}`}
          className="donut-svg"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color[0]} />
              <stop offset="100%" stopColor={color[1]} />
            </linearGradient>
          </defs>
          <circle
            cx={DONUT_SIZE / 2}
            cy={DONUT_SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="var(--bg-input)"
            strokeWidth={STROKE}
          />
          <circle
            cx={DONUT_SIZE / 2}
            cy={DONUT_SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            className="donut-progress"
            transform={`rotate(-90 ${DONUT_SIZE / 2} ${DONUT_SIZE / 2})`}
          />
        </svg>
        <div className="donut-center-text">
          <span className="donut-percentage">{percentage}%</span>
        </div>
        <div className="donut-label">
          <span className="donut-label-icon">{icon}</span>
          <span className="donut-label-text">{label}</span>
        </div>
        {sublabel && <div className="donut-sublabel">{sublabel}</div>}
      </div>
    )
  }

  return (
    <div className="analytics-section" id="analytics-dashboard">
      {/* Section Header */}
      <div className="analytics-header">
        <div className="analytics-header-left">
          <div className="analytics-icon">📊</div>
          <div>
            <h2>Class Analytics</h2>
            <p className="analytics-subtitle">Performance overview for {total} student{total !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      {/* Top Row: Stat Summary Cards */}
      <div className="stat-summary-row">
        <div className="stat-card total">
          <div className="stat-card-header">
            <span className="stat-label">Total Enrolled</span>
            <div className="stat-icon">👥</div>
          </div>
          <div className="stat-value">{total}</div>
          <div className="stat-subtitle">student{total !== 1 ? 's' : ''} in class</div>
        </div>

        <div className="stat-card average">
          <div className="stat-card-header">
            <span className="stat-label">Class Average</span>
            <div className="stat-icon">📈</div>
          </div>
          <div className="stat-value">{average}</div>
          <div className="stat-subtitle">out of 100</div>
        </div>

        <div className="stat-card highest-card">
          <div className="stat-card-header">
            <span className="stat-label">Highest Score</span>
            <div className="stat-icon">🏅</div>
          </div>
          <div className="stat-value">{highest}</div>
          <div className="stat-subtitle">marks scored</div>
        </div>
      </div>

      {/* Middle: Donut Charts Row */}
      <div className="donut-charts-row">
        {/* Pass Rate Donut */}
        <div className="donut-card donut-card-up">
          <DonutChart
            percentage={parseFloat(passPercentage)}
            color={['#22c55e', '#4ade80']}
            gradientId="pass-gradient"
            label="Pass Rate"
            sublabel={`${passed} of ${total} passed`}
            icon="✅"
          />
        </div>

        {/* Fail Rate Donut */}
        <div className="donut-card donut-card-down">
          <DonutChart
            percentage={parseFloat(failPercentage)}
            color={['#ef4444', '#f87171']}
            gradientId="fail-gradient"
            label="Fail Rate"
            sublabel={`${failed} of ${total} failed`}
            icon="❌"
          />
        </div>

        {/* Average Donut */}
        <div className="donut-card donut-card-up">
          <DonutChart
            percentage={parseFloat(average)}
            color={['#3b82f6', '#60a5fa']}
            gradientId="avg-gradient"
            label="Avg Score"
            sublabel={`class average marks`}
            icon="📊"
          />
        </div>

        {/* Highest Score Donut */}
        <div className="donut-card donut-card-down">
          <DonutChart
            percentage={highest}
            color={['#f59e0b', '#fbbf24']}
            gradientId="high-gradient"
            label="Top Score"
            sublabel={topper ? topper.name : '—'}
            icon="🏆"
          />
        </div>
      </div>

      {/* Pass/Fail Distribution Bar */}
      {total > 0 && (
        <div className="distribution-bar-container">
          <div className="distribution-label">Pass / Fail Distribution</div>
          <div className="distribution-bar">
            {passed > 0 && (
              <div
                className="distribution-pass"
                style={{ width: `${passPercentage}%` }}
              >
                <span className="dist-bar-text">{passPercentage}%</span>
              </div>
            )}
            {failed > 0 && (
              <div
                className="distribution-fail"
                style={{ width: `${failPercentage}%` }}
              >
                <span className="dist-bar-text">{failPercentage}%</span>
              </div>
            )}
          </div>
          <div className="distribution-legend">
            <div className="legend-item">
              <span className="legend-dot pass"></span>
              Pass {passed} ({passPercentage}%)
            </div>
            <div className="legend-item">
              <span className="legend-dot fail"></span>
              Fail {failed} ({failPercentage}%)
            </div>
          </div>
        </div>
      )}

      {/* Grade Breakdown Table */}
      {gradeDistribution && (
        <div className="grade-breakdown-container">
          <div className="distribution-label">Grade Breakdown</div>
          <div className="grade-breakdown-grid">
            {gradeDistribution.map((g) => (
              <div className={`grade-chip ${g.cssClass}`} key={g.label}>
                <span className="grade-chip-label">{g.label}</span>
                <span className="grade-chip-count">{g.count}</span>
                <div className="grade-chip-bar">
                  <div
                    className={`grade-chip-fill ${g.cssClass}`}
                    style={{ width: `${g.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Topper Card */}
      {topper && (
        <div className="topper-card">
          <div className="topper-trophy">🏆</div>
          <div className="topper-info">
            <div className="topper-title">Class Topper</div>
            <div className="topper-name">{topper.name}</div>
            <div className="topper-details">
              {highest} marks · Roll: {topper.rollNumber} · Grade {topper.grade?.label || 'A+'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsDashboard
