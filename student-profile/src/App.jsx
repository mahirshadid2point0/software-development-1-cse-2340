import { useState, useEffect } from 'react'
import './App.css'

import { Routes, Route, Link, useNavigate, Navigate, useParams } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardContent
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger
} from './components/ui/dialog'

const sampleStudent = [
  { id: 12345, name: "Mahir", email: "mahir.shadid@gmail.com" },
  { id: 67890, name: "Shadid", email: "shadid@gmail.com" }
]

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fix 2: Match the "students" key
    const saved = localStorage.getItem("students")
    setStudents(saved ? JSON.parse(saved) : sampleStudent)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem("students", JSON.stringify(students))
    }
  }, [students, loading])

  return (
    <div className='min-h-screen bg-black p-4'>
      <h1 className='mb-6 font-bold text-blue-400 text-3xl'>
        Student Profiles
      </h1>

      <Routes>
        {/* Fix 1: Pass `loading` state instead of `setLoading` */}
        <Route
          path='/'
          element={
            <Dashboard
              students={students}
              setStudents={setStudents}
              loading={loading}
            />
          }
        />

        <Route
          path="/student/:id"
          element={
            <StudentsDetails
              students={students}
              loading={loading}
            />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

function Dashboard({ students, setStudents, loading }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  function addStudent(e) {
    e.preventDefault()

    const newStudent = {
      // Fix 3: Generate an integer ID so parseInt(id) matches
      id: Date.now(),
      name: name,
      email: email
    }
    setStudents((previous) => [...previous, newStudent])

    setName("")
    setEmail("")
    setOpen(false)
  }

  if (loading) {
    return <p className="text-white">Loading...</p>
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Total Students: {students.length}</CardTitle>
        </CardHeader>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Add Student</Button>
        </DialogTrigger>

        <DialogContent>
          <DialogTitle>Add new student</DialogTitle>

          <form onSubmit={addStudent} className="space-y-3">
            {/* Fix 5: Use the imported shadcn <Input /> component */}
            <Input
              placeholder='Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              type="email"
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">
              Save Student Info
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <div className='grid gap-3 md:grid-cols-2 lg:grid-cols-3'>
        {students.map((student) => (
          <Card
            key={student.id}
            className="cursor-pointer hover:border-blue-400 transition-colors"
            onClick={() => navigate(`/student/${student.id}`)}
          >
            <CardHeader>
              <CardTitle>{student.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{student.email}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function StudentsDetails({ students, loading }) {
  const { id } = useParams()
  const student = students.find((s) => s.id === parseInt(id))

  if (loading) {
    return <p className="text-white">Loading...</p>
  }

  if (!student) {
    return <Navigate to="/" replace />
  }

  return (
    <Card>
      <CardHeader>
        {/* Fix 4: Use `student` instead of `students` */}
        <CardTitle>{student.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{student.email}</p>
      </CardContent>
      <CardFooter>
        <Link to="/">
          <Button>Back to Dashboard</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

export default App
