import { useState, useCallback, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import StudentForm from './components/StudentForm'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import StudentList from './components/StudentList'
import GradeDistribution from './components/GradeDistribution'
import QuickTips from './components/QuickTips'
import Toast from './components/Toast'
import ConfirmModal from './components/ConfirmModal'

/**
 * Helper: generate a unique gradient color for each student avatar based on their name.
 */
const AVATAR_COLORS = [
  'linear-gradient(135deg, #6366f1, #a78bfa)',
  'linear-gradient(135deg, #e17055, #fab1a0)',
  'linear-gradient(135deg, #00cec9, #81ecec)',
  'linear-gradient(135deg, #fd79a8, #fdcb6e)',
  'linear-gradient(135deg, #0984e3, #74b9ff)',
  'linear-gradient(135deg, #00b894, #55efc4)',
  'linear-gradient(135deg, #e84393, #fd79a8)',
  'linear-gradient(135deg, #636e72, #b2bec3)',
  'linear-gradient(135deg, #d63031, #ff7675)',
  'linear-gradient(135deg, #6c5ce7, #fd79a8)',
]

function getAvatarColor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

function getInitials(name) {
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function getGrade(marks) {
  if (marks >= 90) return { label: 'A+', type: 'excellent' }
  if (marks >= 80) return { label: 'A', type: 'excellent' }
  if (marks >= 70) return { label: 'B', type: 'good' }
  if (marks >= 60) return { label: 'C', type: 'pass' }
  if (marks >= 40) return { label: 'D', type: 'pass' }
  return { label: 'F', type: 'fail' }
}

const PASS_MARK = 40

/**
 * App Component — Root of the Student Management System.
 *
 * State management:
 *   - students: Array of student records (persisted to localStorage)
 *   - theme: 'dark' | 'light' (persisted to localStorage)
 *   - editingStudent: The student currently being edited (or null)
 *   - searchQuery, sortBy, viewMode: List filters/preferences
 *   - toasts: Notification queue
 *   - deleteTarget: Student pending deletion confirmation
 *
 * React concepts demonstrated:
 *   - Components, JSX, Props
 *   - useState, useEffect, useCallback
 *   - Event handling, form handling
 *   - Conditional rendering
 *   - Validation
 *   - localStorage persistence
 */
function App() {
  // ─── State Management ───
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('sms-students')
    if (!saved) return []
    try {
      const parsed = JSON.parse(saved)
      // Migrate old data: re-compute derived fields and normalize field names
      return parsed.map(s => {
        const name = s.name || 'Unknown'
        const rollNumber = s.rollNumber || s.rollNo?.toString() || ''
        const marks = Number(s.marks) || 0
        return {
          ...s,
          rollNumber,
          name,
          marks,
          id: s.id || Date.now().toString() + Math.random(),
          createdAt: s.createdAt || new Date().toISOString(),
          avatarColor: getAvatarColor(name),
          initials: getInitials(name),
          grade: getGrade(marks),
        }
      })
    } catch {
      return []
    }
  })
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sms-theme')
    return saved || 'dark'
  })
  const [editingStudent, setEditingStudent] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [viewMode, setViewMode] = useState('grid')
  const [toasts, setToasts] = useState([])
  const [deleteTarget, setDeleteTarget] = useState(null)

  // ─── Persist to localStorage ───
  useEffect(() => {
    localStorage.setItem('sms-students', JSON.stringify(students))
  }, [students])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('sms-theme', theme)
  }, [theme])

  // ─── Toast Notification System ───
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3500)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  // ─── CRUD Operations ───
  const addStudent = useCallback((student) => {
    const newStudent = {
      ...student,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      avatarColor: getAvatarColor(student.name),
      initials: getInitials(student.name),
      grade: getGrade(Number(student.marks)),
    }
    setStudents(prev => [newStudent, ...prev])
    showToast(`${student.name} has been added successfully!`, 'success')
  }, [showToast])

  const updateStudent = useCallback((updatedStudent) => {
    setStudents(prev =>
      prev.map(s =>
        s.id === updatedStudent.id
          ? {
              ...updatedStudent,
              avatarColor: getAvatarColor(updatedStudent.name),
              initials: getInitials(updatedStudent.name),
              grade: getGrade(Number(updatedStudent.marks)),
            }
          : s
      )
    )
    setEditingStudent(null)
    showToast(`${updatedStudent.name}'s record has been updated!`, 'info')
  }, [showToast])

  const confirmDelete = useCallback((student) => {
    setDeleteTarget(student)
  }, [])

  const deleteStudent = useCallback(() => {
    if (!deleteTarget) return
    setStudents(prev => prev.filter(s => s.id !== deleteTarget.id))
    showToast(`${deleteTarget.name} has been removed.`, 'error')
    setDeleteTarget(null)
    if (editingStudent?.id === deleteTarget.id) {
      setEditingStudent(null)
    }
  }, [deleteTarget, editingStudent, showToast])

  const startEdit = useCallback((student) => {
    setEditingStudent(student)
    // Scroll to form on mobile
    document.getElementById('student-form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const cancelEdit = useCallback(() => {
    setEditingStudent(null)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  // ─── Filter, Search & Sort ───
  const filteredStudents = students
    .filter(s => {
      const query = searchQuery.toLowerCase()
      return (
        s.name.toLowerCase().includes(query) ||
        s.rollNumber.toLowerCase().includes(query) ||
        s.marks.toString().includes(query)
      )
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest': return new Date(b.createdAt) - new Date(a.createdAt)
        case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt)
        case 'name-asc': return a.name.localeCompare(b.name)
        case 'name-desc': return b.name.localeCompare(a.name)
        case 'marks-high': return Number(b.marks) - Number(a.marks)
        case 'marks-low': return Number(a.marks) - Number(b.marks)
        case 'roll-asc': return a.rollNumber.localeCompare(b.rollNumber, undefined, { numeric: true })
        default: return 0
      }
    })

  // ─── Analytics Data ───
  const gradesTiers = [
    { label: 'A+', min: 90, max: 100, cssClass: 'a-plus' },
    { label: 'A', min: 80, max: 89, cssClass: 'a' },
    { label: 'B', min: 70, max: 79, cssClass: 'b' },
    { label: 'C', min: 60, max: 69, cssClass: 'c' },
    { label: 'D', min: 40, max: 59, cssClass: 'd' },
    { label: 'F', min: 0, max: 39, cssClass: 'f' },
  ]

  const gradeDistribution = gradesTiers.map((g) => {
    const count = students.filter(
      (s) => Number(s.marks) >= g.min && Number(s.marks) <= g.max
    ).length
    return {
      ...g,
      count,
      percent: students.length ? ((count / students.length) * 100).toFixed(1) : 0,
    }
  })

  const analytics = {
    total: students.length,
    passed: students.filter(s => Number(s.marks) >= PASS_MARK).length,
    failed: students.filter(s => Number(s.marks) < PASS_MARK).length,
    average: students.length
      ? (students.reduce((sum, s) => sum + Number(s.marks), 0) / students.length).toFixed(1)
      : 0,
    highest: students.length
      ? Math.max(...students.map(s => Number(s.marks)))
      : 0,
    topper: students.length
      ? students.reduce((top, s) => (Number(s.marks) > Number(top.marks) ? s : top), students[0])
      : null,
    passPercentage: students.length
      ? ((students.filter(s => Number(s.marks) >= PASS_MARK).length / students.length) * 100).toFixed(1)
      : 0,
    failPercentage: students.length
      ? ((students.filter(s => Number(s.marks) < PASS_MARK).length / students.length) * 100).toFixed(1)
      : 0,
    gradeDistribution,
  }

  // ─── Check if roll number is unique ───
  const isRollNumberUnique = useCallback((rollNumber, excludeId = null) => {
    return !students.some(
      s => s.rollNumber.toLowerCase() === rollNumber.toLowerCase() && s.id !== excludeId
    )
  }, [students])

  return (
    <div className="app-container">
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        studentCount={students.length}
      />

      <main className="main-layout">
        {/* Sidebar: Form + Grade Distribution + Tips */}
        <aside className="sidebar">
          <StudentForm
            onAdd={addStudent}
            onUpdate={updateStudent}
            editingStudent={editingStudent}
            onCancelEdit={cancelEdit}
            isRollNumberUnique={isRollNumberUnique}
          />
          <GradeDistribution students={students} />
          <QuickTips />
        </aside>

        {/* Main Content: Analytics + Student List */}
        <section className="content-area">
          {students.length > 0 && (
            <AnalyticsDashboard analytics={analytics} />
          )}

          <StudentList
            students={filteredStudents}
            totalCount={students.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
            viewMode={viewMode}
            setViewMode={setViewMode}
            onEdit={startEdit}
            onDelete={confirmDelete}
            editingId={editingStudent?.id}
          />
        </section>
      </main>

      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <ConfirmModal
          student={deleteTarget}
          onConfirm={deleteStudent}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}

export default App
