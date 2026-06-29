import { useState, useEffect, useRef } from 'react'

/**
 * StudentForm Component
 * Handles both adding new students and editing existing ones.
 * Props: onAdd, onUpdate, editingStudent, onCancelEdit, isRollNumberUnique
 * Uses: useState, form handling, validation, conditional rendering, event handling
 */
function StudentForm({ onAdd, onUpdate, editingStudent, onCancelEdit, isRollNumberUnique }) {
  const [rollNumber, setRollNumber] = useState('')
  const [name, setName] = useState('')
  const [marks, setMarks] = useState('')
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const rollRef = useRef(null)

  // Pre-fill form when editing a student
  useEffect(() => {
    if (editingStudent) {
      setRollNumber(editingStudent.rollNumber)
      setName(editingStudent.name)
      setMarks(editingStudent.marks.toString())
      setErrors({})
      setTouched({})
      rollRef.current?.focus()
    }
  }, [editingStudent])

  const isEditing = !!editingStudent

  // ─── Validation ───
  function validate(field, value) {
    const newErrors = { ...errors }

    if (field === 'rollNumber' || field === 'all') {
      const rollVal = field === 'all' ? rollNumber : value
      if (!rollVal.trim()) {
        newErrors.rollNumber = 'Roll number is required'
      } else if (rollVal.trim().length > 20) {
        newErrors.rollNumber = 'Max 20 characters'
      } else if (!isRollNumberUnique(rollVal.trim(), editingStudent?.id)) {
        newErrors.rollNumber = 'This roll number already exists'
      } else {
        delete newErrors.rollNumber
      }
    }

    if (field === 'name' || field === 'all') {
      const nameVal = field === 'all' ? name : value
      if (!nameVal.trim()) {
        newErrors.name = 'Student name is required'
      } else if (nameVal.trim().length < 2) {
        newErrors.name = 'Name must be at least 2 characters'
      } else if (nameVal.trim().length > 50) {
        newErrors.name = 'Max 50 characters'
      } else if (!/^[a-zA-Z\s.'-]+$/.test(nameVal.trim())) {
        newErrors.name = 'Only letters, spaces, dots, hyphens allowed'
      } else {
        delete newErrors.name
      }
    }

    if (field === 'marks' || field === 'all') {
      const marksVal = field === 'all' ? marks : value
      if (!marksVal.toString().trim()) {
        newErrors.marks = 'Marks are required'
      } else if (isNaN(Number(marksVal)) || Number(marksVal) < 0) {
        newErrors.marks = 'Enter a valid number (0 or above)'
      } else if (Number(marksVal) > 100) {
        newErrors.marks = 'Maximum marks is 100'
      } else if (!Number.isInteger(Number(marksVal))) {
        newErrors.marks = 'Enter a whole number'
      } else {
        delete newErrors.marks
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleBlur(field) {
    setTouched(prev => ({ ...prev, [field]: true }))
    const valueMap = { rollNumber, name, marks }
    validate(field, valueMap[field])
  }

  function handleSubmit(e) {
    e.preventDefault()
    setTouched({ rollNumber: true, name: true, marks: true })

    if (!validate('all')) return

    const student = {
      rollNumber: rollNumber.trim(),
      name: name.trim(),
      marks: Number(marks),
    }

    if (isEditing) {
      onUpdate({ ...editingStudent, ...student })
    } else {
      onAdd(student)
    }

    resetForm()
  }

  function resetForm() {
    setRollNumber('')
    setName('')
    setMarks('')
    setErrors({})
    setTouched({})
    rollRef.current?.focus()
  }

  function handleCancel() {
    resetForm()
    onCancelEdit()
  }

  // Grade preview from marks
  function getMarksInfo(value) {
    const num = Number(value)
    if (isNaN(num) || num < 0 || num > 100) return null
    if (num >= 90) return { grade: 'A+', type: 'excellent', label: 'Outstanding' }
    if (num >= 80) return { grade: 'A', type: 'excellent', label: 'Excellent' }
    if (num >= 70) return { grade: 'B', type: 'good', label: 'Very Good' }
    if (num >= 60) return { grade: 'C', type: 'pass', label: 'Good' }
    if (num >= 40) return { grade: 'D', type: 'pass', label: 'Passing' }
    return { grade: 'F', type: 'fail', label: 'Below Average' }
  }

  const marksInfo = marks ? getMarksInfo(marks) : null

  return (
    <div className="glass-card form-card" id="student-form-card">
      <div className="form-header">
        <div className="form-header-left">
          <div className="form-icon">
            {isEditing ? '✏️' : '➕'}
          </div>
          <h2 className="form-title">
            {isEditing ? 'Edit Student' : 'Add New Student'}
          </h2>
        </div>
        {isEditing && (
          <button
            className="form-cancel-btn"
            onClick={handleCancel}
            type="button"
            id="cancel-edit-btn"
          >
            ✕ Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate id="student-form">
        {/* Roll Number */}
        <div className="form-group">
          <label className="form-label" htmlFor="roll-number-input">
            🎫 Roll Number <span className="required">*</span>
          </label>
          <input
            id="roll-number-input"
            ref={rollRef}
            className={`form-input ${touched.rollNumber && errors.rollNumber ? 'error' : ''}`}
            type="text"
            placeholder="e.g. CS-2024-001"
            value={rollNumber}
            onChange={(e) => {
              setRollNumber(e.target.value)
              if (touched.rollNumber) validate('rollNumber', e.target.value)
            }}
            onBlur={() => handleBlur('rollNumber')}
            autoComplete="off"
          />
          {touched.rollNumber && errors.rollNumber && (
            <div className="form-error" id="roll-error">
              ⚠️ {errors.rollNumber}
            </div>
          )}
        </div>

        {/* Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="name-input">
            👤 Student Name <span className="required">*</span>
          </label>
          <input
            id="name-input"
            className={`form-input ${touched.name && errors.name ? 'error' : ''}`}
            type="text"
            placeholder="e.g. John Doe"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (touched.name) validate('name', e.target.value)
            }}
            onBlur={() => handleBlur('name')}
            autoComplete="off"
          />
          {touched.name && errors.name && (
            <div className="form-error" id="name-error">
              ⚠️ {errors.name}
            </div>
          )}
        </div>

        {/* Marks */}
        <div className="form-group">
          <label className="form-label" htmlFor="marks-input">
            📊 Marks (0-100) <span className="required">*</span>
          </label>
          <input
            id="marks-input"
            className={`form-input marks-input ${touched.marks && errors.marks ? 'error' : ''}`}
            type="number"
            min="0"
            max="100"
            step="1"
            placeholder="0 – 100"
            value={marks}
            onChange={(e) => {
              setMarks(e.target.value)
              if (touched.marks) validate('marks', e.target.value)
            }}
            onBlur={() => handleBlur('marks')}
          />
          {touched.marks && errors.marks && (
            <div className="form-error" id="marks-error">
              ⚠️ {errors.marks}
            </div>
          )}

          {/* Live marks preview */}
          {marksInfo && !errors.marks && (
            <div className="marks-preview" id="marks-preview">
              <div className="marks-bar-container">
                <div
                  className={`marks-bar ${marksInfo.type}`}
                  style={{ width: `${Number(marks)}%` }}
                ></div>
              </div>
              <span className={`marks-grade-badge ${marksInfo.type}`}>
                {marksInfo.grade} • {marksInfo.label}
              </span>
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className={`form-submit-btn ${isEditing ? 'editing' : ''}`}
          id="submit-btn"
        >
          {isEditing ? '✓ Update Student' : '+ Add Student'}
        </button>
      </form>
    </div>
  )
}

export default StudentForm
