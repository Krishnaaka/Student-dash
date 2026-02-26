import { useState, useMemo } from 'react'
import { StudentProvider, useStudents } from './context/StudentContext'
import StatCards from './components/StatCards'
import StudentTable from './components/StudentTable'
import StudentForm from './components/StudentForm'
import ToastContainer from './components/ToastContainer'

const COURSES = [
    '', 'Computer Science', 'Data Science', 'Electrical Eng.',
    'Mechanical Eng.', 'Civil Eng.', 'Information Technology', 'Mathematics', 'Physics',
]

function Dashboard() {
    const { students } = useStudents()
    const [showAddForm, setShowAddForm] = useState(false)
    const [search, setSearch] = useState('')
    const [filterCourse, setFilterCourse] = useState('')
    const [filterStatus, setFilterStatus] = useState('')

    const uniqueCourses = useMemo(() =>
        [...new Set(students.map(s => s.course))].sort(),
        [students]
    )

    return (
        <div className="app-layout">
            {/* ─── Header ─────────────────────────────────────────── */}
            <header className="top-header">
                <div className="header-brand">
                    <div className="brand-icon">🎓</div>
                    <span className="brand-name">Student Dashboard</span>
                </div>
                <div className="header-right">
                    <span className="header-badge">Admin Panel</span>
                </div>
            </header>

            {/* ─── Main ───────────────────────────────────────────── */}
            <main className="main-content">
                {/* Stats */}
                <StatCards />

                {/* Controls */}
                <div className="controls-bar">
                    <div className="search-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            id="search-input"
                            className="search-input"
                            placeholder="Search by name, email or course…"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        id="filter-course"
                        className="filter-select"
                        value={filterCourse}
                        onChange={e => setFilterCourse(e.target.value)}
                    >
                        <option value="">All Courses</option>
                        {uniqueCourses.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>

                    <select
                        id="filter-status"
                        className="filter-select"
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>

                    <button
                        id="add-student-btn"
                        className="btn btn-primary"
                        onClick={() => setShowAddForm(true)}
                    >
                        ➕ Add Student
                    </button>
                </div>

                {/* Table */}
                <StudentTable
                    search={search}
                    filterCourse={filterCourse}
                    filterStatus={filterStatus}
                />
            </main>

            {/* ─── Add Modal ──────────────────────────────────────── */}
            {showAddForm && (
                <StudentForm onClose={() => setShowAddForm(false)} />
            )}

            {/* ─── Toasts ─────────────────────────────────────────── */}
            <ToastContainer />
        </div>
    )
}

export default function App() {
    return (
        <StudentProvider>
            <Dashboard />
        </StudentProvider>
    )
}
