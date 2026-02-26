import { useState } from 'react'
import { useStudents } from '../context/StudentContext'

const COURSES = [
    'Computer Science',
    'Data Science',
    'Electrical Eng.',
    'Mechanical Eng.',
    'Civil Eng.',
    'Information Technology',
    'Mathematics',
    'Physics',
]

function validate(form) {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Name is required'
    if (!form.email.trim()) errors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email'
    if (!form.course) errors.course = 'Course is required'
    if (!form.phone.trim()) errors.phone = 'Phone is required'
    const gpa = parseFloat(form.gpa)
    if (isNaN(gpa) || gpa < 0 || gpa > 10) errors.gpa = 'GPA must be 0–10'
    const att = parseInt(form.attendance)
    if (isNaN(att) || att < 0 || att > 100) errors.attendance = 'Attendance must be 0–100'
    return errors
}

function gradeFromGpa(gpa) {
    if (gpa >= 9) return 'A'
    if (gpa >= 7.5) return 'B'
    if (gpa >= 6) return 'C'
    if (gpa >= 5) return 'D'
    return 'F'
}

export default function StudentForm({ student, onClose }) {
    const { addStudent, updateStudent } = useStudents()
    const isEdit = !!student

    const [form, setForm] = useState({
        name: student?.name || '',
        email: student?.email || '',
        course: student?.course || '',
        phone: student?.phone || '',
        gpa: student?.gpa?.toString() || '',
        attendance: student?.attendance?.toString() || '',
        status: student?.status || 'active',
    })
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const errs = validate(form)
        if (Object.keys(errs).length) { setErrors(errs); return }
        setSubmitting(true)
        const gpa = parseFloat(form.gpa)
        const payload = {
            ...form,
            gpa,
            attendance: parseInt(form.attendance),
            grade: gradeFromGpa(gpa),
        }
        setTimeout(() => {
            if (isEdit) updateStudent(student.id, payload)
            else addStudent(payload)
            setSubmitting(false)
            onClose()
        }, 300)
    }

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header">
                    <h2 className="modal-title">{isEdit ? '✏️ Edit Student' : '➕ Add New Student'}</h2>
                    <button id="modal-close-btn" className="modal-close" onClick={onClose}>✕</button>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">Full Name *</label>
                            <input
                                id="field-name"
                                name="name"
                                className={`form-control ${errors.name ? 'error' : ''}`}
                                placeholder="e.g. Ananya Sharma"
                                value={form.name}
                                onChange={handleChange}
                            />
                            {errors.name && <span className="form-error">⚠ {errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email *</label>
                            <input
                                id="field-email"
                                name="email"
                                type="email"
                                className={`form-control ${errors.email ? 'error' : ''}`}
                                placeholder="student@edu.in"
                                value={form.email}
                                onChange={handleChange}
                            />
                            {errors.email && <span className="form-error">⚠ {errors.email}</span>}
                        </div>

                        <div className="form-group full-width">
                            <label className="form-label">Course *</label>
                            <select
                                id="field-course"
                                name="course"
                                className={`form-control ${errors.course ? 'error' : ''}`}
                                value={form.course}
                                onChange={handleChange}
                            >
                                <option value="">Select a course…</option>
                                {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            {errors.course && <span className="form-error">⚠ {errors.course}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Phone *</label>
                            <input
                                id="field-phone"
                                name="phone"
                                className={`form-control ${errors.phone ? 'error' : ''}`}
                                placeholder="+91 99999 99999"
                                value={form.phone}
                                onChange={handleChange}
                            />
                            {errors.phone && <span className="form-error">⚠ {errors.phone}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                id="field-status"
                                name="status"
                                className="form-control"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">GPA (0–10) *</label>
                            <input
                                id="field-gpa"
                                name="gpa"
                                type="number"
                                step="0.1"
                                min="0"
                                max="10"
                                className={`form-control ${errors.gpa ? 'error' : ''}`}
                                placeholder="e.g. 8.5"
                                value={form.gpa}
                                onChange={handleChange}
                            />
                            {errors.gpa && <span className="form-error">⚠ {errors.gpa}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Attendance % *</label>
                            <input
                                id="field-attendance"
                                name="attendance"
                                type="number"
                                min="0"
                                max="100"
                                className={`form-control ${errors.attendance ? 'error' : ''}`}
                                placeholder="e.g. 90"
                                value={form.attendance}
                                onChange={handleChange}
                            />
                            {errors.attendance && <span className="form-error">⚠ {errors.attendance}</span>}
                        </div>
                    </div>

                    <div className="form-actions">
                        <button id="form-cancel-btn" type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button id="form-submit-btn" type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? '⏳ Saving…' : isEdit ? '✅ Save Changes' : '➕ Add Student'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
