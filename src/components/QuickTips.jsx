/**
 * QuickTips Component
 * Shows helpful tips about the application in the sidebar.
 * Demonstrates: JSX, static component rendering
 */
function QuickTips() {
  const tips = [
    { emoji: '🎫', text: 'Roll numbers must be unique for each student.' },
    { emoji: '📊', text: 'Marks are scored from 0 to 100. 40+ is a pass.' },
    { emoji: '🌙', text: 'Toggle dark/light mode using the header button.' },
    { emoji: '🔍', text: 'Search by name, roll number, or marks score.' },
    { emoji: '💾', text: 'Data auto-saves to your browser\'s local storage.' },
  ]

  return (
    <div className="glass-card tips-card" id="quick-tips">
      <div className="tips-header">
        <div className="tips-icon">💡</div>
        <h3 className="tips-title">Quick Tips</h3>
      </div>

      <ul className="tips-list">
        {tips.map((tip, index) => (
          <li key={index}>
            <span className="tip-emoji">{tip.emoji}</span>
            <span>{tip.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default QuickTips
