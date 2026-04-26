import StudentRow from './StudentRow'

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="student-table-container">
      <h2>Student Records</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Score</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <StudentRow
              key={student.id}
              student={student}
              onUpdateScore={onUpdateScore}
            />
          ))}
        </tbody>
      </table>
      {students.length === 0 && (
        <p className="no-data">No students added yet. Add your first student!</p>
      )}
    </div>
  )
}

export default StudentTable