import { useState, useMemo } from 'react'
import { useStudents } from '../context/StudentContext'
import StudentForm from './StudentForm'
import ConfirmDialog from './ConfirmDialog'

const AVATAR_COLORS = [
    '#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#f97316',
]

function getAvatarColor(name) {
    let hash = 0
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
}

export default function StudentTable({ search, filterCourse, filterStatus }) {
    const { students, deleteStudent } = useStudents()
    const [editStudent, setEditStudent] = useState(null)
    const [deleteId, setDeleteId] = useState(null)

    const filtered = useMemo(() => {
        return students.filter(s => {
            const q = search.toLowerCase()
            const matchSearch = !q ||
                s.name.toLowerCase().includes(q) ||
                s.email.toLowerCase().includes(q) ||
                s.course.toLowerCase().includes(q)
            const matchCourse = !filterCourse || s.course === filterCourse
            const matchStatus = !filterStatus || s.status === filterStatus
            return matchSearch && matchCourse && matchStatus
        })
    }, [students, search, filterCourse, filterStatus])

    const handleDelete = (id) => {
        deleteStudent(id)
        setDeleteId(null)
    }

    const deleteTarget = students.find(s => s.id === deleteId)

    return (
        <>
            <div className="table-container">
                <div className="table-header-bar">
                    <span className="table-title">📋 Student Records</span>
                    <span className="table-count">{filtered.length} of {students.length} total</span>
                </div>

                {filtered.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🔍</div>
                        <div className="empty-title">No students found</div>
                        <div className="empty-text">Try adjusting your search or filters</div>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table className="student-table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Course</th>
                                    <th>GPA / Grade</th>
                                    <th>Attendance</th>
                                    <th>Status</th>
                                    <th>Joined</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(student => (
                                    <tr key={student.id}>
                                        <td>
                                            <div className="student-name-cell">
                                                <div
                                                    className="student-avatar"
                                                    style={{ background: getAvatarColor(student.name) }}
                                                >
                                                    {getInitials(student.name)}
                                                </div>
                                                <div>
                                                    <div className="student-name-text">{student.name}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{student.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{student.course}</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div className={`grade-badge grade-${student.grade}`}>{student.grade}</div>
                                                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{student.gpa} GPA</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div className="progress-bar">
                                                    <div
                                                        className="progress-fill"
                                                        style={{ width: `${student.attendance}%` }}
                                                    />
                                                </div>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.attendance}%</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`status-badge status-${student.status}`}>
                                                <span className="status-dot" />
                                                {student.status === 'active' ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                            {new Date(student.joinDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td>
                                            <div className="actions-cell">
                                                <button
                                                    id={`edit-${student.id}`}
                                                    className="btn-icon edit"
                                                    title="Edit student"
                                                    onClick={() => setEditStudent(student)}
                                                >✏️</button>
                                                <button
                                                    id={`delete-${student.id}`}
                                                    className="btn-icon delete"
                                                    title="Delete student"
                                                    onClick={() => setDeleteId(student.id)}
                                                >🗑️</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {editStudent && (
                <StudentForm
                    student={editStudent}
                    onClose={() => setEditStudent(null)}
                />
            )}

            {deleteId && (
                <ConfirmDialog
                    studentName={deleteTarget?.name}
                    onConfirm={() => handleDelete(deleteId)}
                    onCancel={() => setDeleteId(null)}
                />
            )}
        </>
    )
}
