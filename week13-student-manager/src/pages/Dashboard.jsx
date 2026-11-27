import { Link } from 'react-router-dom'
import { Plus, Search, Users, ArrowUpRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge, Button, Card, Input } from '../components/ui'

export default function Dashboard({ students, onDelete }) {
  const [search, setSearch] = useState('')
  // useMemo derives the visible list from the current search text and students.
  const filteredStudents = useMemo(() => students.filter(student =>
    `${student.name} ${student.email} ${student.studentId}`.toLowerCase().includes(search.toLowerCase())
  ), [students, search])

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-sm font-semibold text-indigo-600">COURSE PROJECT</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Student dashboard</h1><p className="mt-2 text-sm text-slate-500">Register, search and manage student records.</p></div>
        <Link to="/add"><Button><Plus size={17} /> Add student</Button></Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4 p-5"><span className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><Users /></span><div><p className="text-sm text-slate-500">Total students</p><p className="text-2xl font-bold">{students.length}</p></div></Card>
        <Card className="p-5"><p className="text-sm text-slate-500">Application type</p><p className="mt-1 text-lg font-bold">Single-page app</p><Badge>React Router</Badge></Card>
        <Card className="p-5"><p className="text-sm text-slate-500">Data storage</p><p className="mt-1 text-lg font-bold">Local storage</p><Badge tone="green">Persistent in browser</Badge></Card>
      </div>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><h2 className="text-lg font-bold text-slate-900">Student records</h2><div className="relative w-full sm:max-w-xs"><Search className="absolute left-3 top-3 text-slate-400" size={16} /><Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email or ID" className="pl-9" /></div></div>
      {filteredStudents.length === 0 ? <Card className="p-10 text-center"><p className="font-semibold">No students found</p><p className="mt-1 text-sm text-slate-500">Try another search or add a student.</p></Card> :
        <div className="grid gap-4 md:grid-cols-2">
          {filteredStudents.map(student => <Card key={student.id} className="p-5">
            <div className="flex items-start justify-between gap-3"><div><h3 className="font-bold text-slate-900">{student.name}</h3><p className="mt-1 text-sm text-slate-500">{student.email}</p></div><Badge>{student.department}</Badge></div>
            <p className="mt-4 text-xs text-slate-500">Student ID: <span className="font-semibold text-slate-700">{student.studentId}</span></p>
            <div className="mt-5 flex justify-between border-t border-slate-100 pt-4"><Link to={`/students/${student.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900">View profile <ArrowUpRight size={15} /></Link><Button variant="danger" onClick={() => onDelete(student.id)}>Delete</Button></div>
          </Card>)}
        </div>}
    </div>
  )
}
