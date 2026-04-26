import { useState } from 'react'

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!name.trim()) {
      setError('Please enter a student name')
      return
    }
    
    if (score === '' || isNaN(score) || score < 0 || score > 100) {
      setError('Please enter a valid score between 0 and 100')
      return
    }
    
    onAddStudent(name.trim(), Number(score))
    setName('')
    setScore('')
    setError('')
  }

  return (
    <div className="add-student-form">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <input
            type="number"
            placeholder="Score (0-100)"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="form-input"
            min="0"
            max="100"
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="btn-submit">
          + Add Student
        </button>
      </form>
    </div>
  )
}

export default AddStudentForm