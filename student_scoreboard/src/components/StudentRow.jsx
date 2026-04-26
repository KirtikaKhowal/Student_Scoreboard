import { useState } from 'react'

function StudentRow({ student, onUpdateScore }) {
  const [editScore, setEditScore] = useState(student.score)
  const [isEditing, setIsEditing] = useState(false)

  const handleUpdate = () => {
    onUpdateScore(student.id, editScore)
    setIsEditing(false)
  }

  const isPass = student.score >= 40

  return (
    <tr className="student-row">
      <td className="student-name">{student.name}</td>
      <td className="student-score">
        {isEditing ? (
          <input
            type="number"
            className="score-input"
            value={editScore}
            onChange={(e) => setEditScore(e.target.value)}
            min="0"
            max="100"
            autoFocus
          />
        ) : (
          <span className="score-display">{student.score}</span>
        )}
      </td>
      <td>
        <span className={`status-badge ${isPass ? 'pass' : 'fail'}`}>
          {isPass ? '✓ Pass' : '✗ Fail'}
        </span>
      </td>
      <td>
        {isEditing ? (
          <div className="action-buttons">
            <button className="btn-save" onClick={handleUpdate}>
              Save
            </button>
            <button 
              className="btn-cancel" 
              onClick={() => {
                setEditScore(student.score)
                setIsEditing(false)
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button className="btn-edit" onClick={() => setIsEditing(true)}>
            Edit Score
          </button>
        )}
      </td>
    </tr>
  )
}

export default StudentRow