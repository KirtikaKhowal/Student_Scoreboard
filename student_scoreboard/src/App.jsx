import { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'
import './App.css'

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', score: 85 },
    { id: 2, name: 'Jane Smith', score: 42 },
    { id: 3, name: 'Bob Johnson', score: 38 },
    { id: 4, name: 'Alice Brown', score: 67 },
  ])

  const updateScore = (id, newScore) => {
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === id
          ? { ...student, score: Math.max(0, Math.min(100, Number(newScore))) }
          : student
      )
    )
  }

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name: name,
      score: Number(score)
    }
    setStudents([...students, newStudent])
  }

  return (
    <div className="app">
      <Header />
      <AddStudentForm onAddStudent={addStudent} />
      <StudentTable students={students} onUpdateScore={updateScore} />
    </div>
  )
}

export default App