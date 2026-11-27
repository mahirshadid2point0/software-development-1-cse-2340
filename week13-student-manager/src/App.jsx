import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import AddStudent from './pages/AddStudent'
import StudentDetails from './pages/StudentDetails'
import DebugLab from './pages/DebugLab'

const starterStudents = []

export default function App() {
  const [students, setStudents] = useState(() => {
    // Lazy initialization reads saved data once when the app starts.
    const saved = localStorage.getItem('week13-students')
    return saved ? JSON.parse(saved) : starterStudents
  })

  // Keep browser storage synchronized whenever the student list changes.
  useEffect(() => {
    localStorage.setItem('week13-students', JSON.stringify(students))
  }, [students])

  function addStudent(studentData) {
    const newStudent = { ...studentData, id: Date.now() }
    setStudents(previousStudents => [...previousStudents, newStudent])
  }

  function deleteStudent(studentId) {
    setStudents(previousStudents => previousStudents.filter(student => student.id !== studentId))
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard students={students} onDelete={deleteStudent} />} />
        <Route path="/add" element={<AddStudent onAdd={addStudent} />} />
        <Route path="/students/:id" element={<StudentDetails students={students} />} />
        <Route path="/debug-lab" element={<DebugLab />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
