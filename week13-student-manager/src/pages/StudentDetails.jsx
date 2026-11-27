import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Mail, Hash } from 'lucide-react'
import { Badge, Card } from '../components/ui'

export default function StudentDetails({ students }) {
  const { id } = useParams() // URL parameters are strings.
  const student = students.find(item => item.id === Number(id))
  if (!student) return <Navigate to="/" replace /> // Redirect if the ID does not exist.
  return <div className="space-y-5"><Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-700"><ArrowLeft size={16} /> Back to dashboard</Link><Card className="max-w-xl p-7"><Badge>{student.department}</Badge><h1 className="mt-4 text-2xl font-bold">{student.name}</h1><div className="mt-6 space-y-3 text-sm text-slate-600"><p className="flex items-center gap-2"><Mail size={17} /> {student.email}</p><p className="flex items-center gap-2"><Hash size={17} /> {student.studentId}</p></div></Card></div>
}
