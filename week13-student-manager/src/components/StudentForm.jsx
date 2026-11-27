import { useState } from 'react'
import { Button, Card, Field, Input } from './ui'

const emptyForm = { name: '', email: '', studentId: '', department: 'CSE' }

export default function StudentForm({ onSubmit, initialValues = emptyForm, submitText = 'Save student' }) {
  // Controlled form: React state is the single source of truth for each input.
  const [form, setForm] = useState(initialValues)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
  }

  function validate() {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter the student name.'
    else if (form.name.trim().length < 2) nextErrors.name = 'Name must contain at least 2 characters.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!/^\d{5,12}$/.test(form.studentId)) nextErrors.studentId = 'Student ID must contain 5–12 digits.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault() // Stop the browser from refreshing the page.
    if (!validate()) return
    onSubmit({ ...form, name: form.name.trim(), email: form.email.trim() })
    if (!initialValues.id) setForm(emptyForm)
  }

  return (
    <Card className="max-w-2xl p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="name" error={errors.name}>
            <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Mahir Shadid" />
          </Field>
          <Field label="Email address" htmlFor="email" error={errors.email}>
            <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="mahir@gmail.com" />
          </Field>
          <Field label="Student ID" htmlFor="studentId" error={errors.studentId} hint="Use 5–12 digits.">
            <Input id="studentId" name="studentId" value={form.studentId} onChange={handleChange} placeholder="e.g. 123456" />
          </Field>
          <Field label="Department" htmlFor="department">
            <select id="department" name="department" value={form.department} onChange={handleChange} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100">
              <option value="CSE">Computer Science & Engineering</option>
              <option value="EEE">Electrical & Electronic Engineering</option>
              <option value="BBA">Business Administration</option>
            </select>
          </Field>
        </div>
        <div className="flex justify-end"><Button type="submit">{submitText}</Button></div>
      </form>
    </Card>
  )
}
