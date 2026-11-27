import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import StudentForm from '../components/StudentForm'

export default function AddStudent({ onAdd }) {
  const navigate = useNavigate()
  function handleAdd(studentData) {
    onAdd(studentData)
    navigate('/') // useNavigate performs navigation after a successful submit.
  }
  return <div className="space-y-5"><Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-700"><ArrowLeft size={16} /> Back to dashboard</Link><div><p className="text-sm font-semibold text-indigo-600">CONTROLLED FORM</p><h1 className="mt-1 text-3xl font-bold">Register a student</h1><p className="mt-2 text-sm text-slate-500">All fields are controlled by React state and validated before submission.</p></div><StudentForm onSubmit={handleAdd} /></div>
}
