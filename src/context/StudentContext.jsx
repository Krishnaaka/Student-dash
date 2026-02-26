import { createContext, useContext, useState, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'

// ─── Seed Data ────────────────────────────────────────────────────────────────
const SEED_STUDENTS = [
    {
        id: uuidv4(),
        name: 'Ananya Sharma',
        email: 'ananya.sharma@edu.in',
        course: 'Computer Science',
        grade: 'A',
        gpa: 9.2,
        attendance: 93,
        status: 'active',
        joinDate: '2023-08-01',
        phone: '+91 98765 43210',
    },
    {
        id: uuidv4(),
        name: 'Rohan Verma',
        email: 'rohan.verma@edu.in',
        course: 'Electrical Eng.',
        grade: 'B',
        gpa: 7.8,
        attendance: 81,
        status: 'active',
        joinDate: '2023-08-01',
        phone: '+91 91234 56789',
    },
    {
        id: uuidv4(),
        name: 'Priya Nair',
        email: 'priya.nair@edu.in',
        course: 'Data Science',
        grade: 'A',
        gpa: 9.6,
        attendance: 97,
        status: 'active',
        joinDate: '2023-08-01',
        phone: '+91 99887 76655',
    },
    {
        id: uuidv4(),
        name: 'Arjun Mehta',
        email: 'arjun.mehta@edu.in',
        course: 'Mechanical Eng.',
        grade: 'C',
        gpa: 6.3,
        attendance: 72,
        status: 'inactive',
        joinDate: '2022-08-01',
        phone: '+91 87654 32109',
    },
    {
        id: uuidv4(),
        name: 'Sneha Pillai',
        email: 'sneha.pillai@edu.in',
        course: 'Civil Eng.',
        grade: 'B',
        gpa: 8.1,
        attendance: 88,
        status: 'active',
        joinDate: '2024-01-15',
        phone: '+91 76543 21098',
    },
]

// ─── Context ──────────────────────────────────────────────────────────────────
const StudentContext = createContext(null)

export function StudentProvider({ children }) {
    const [students, setStudents] = useState(SEED_STUDENTS)
    const [toasts, setToasts] = useState([])

    const addToast = useCallback((message, type = 'success') => {
        const id = uuidv4()
        setToasts(prev => [...prev, { id, message, type }])
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
    }, [])

    const addStudent = useCallback((data) => {
        const student = { ...data, id: uuidv4(), joinDate: new Date().toISOString().split('T')[0] }
        setStudents(prev => [student, ...prev])
        addToast(`✅ ${data.name} added successfully!`)
    }, [addToast])

    const updateStudent = useCallback((id, data) => {
        setStudents(prev => prev.map(s => s.id === id ? { ...s, ...data } : s))
        addToast(`✏️ ${data.name} updated successfully!`)
    }, [addToast])

    const deleteStudent = useCallback((id) => {
        const student = students.find(s => s.id === id)
        setStudents(prev => prev.filter(s => s.id !== id))
        addToast(`🗑️ ${student?.name} removed.`, 'error')
    }, [students, addToast])

    const stats = {
        total: students.length,
        active: students.filter(s => s.status === 'active').length,
        avgGpa: students.length
            ? (students.reduce((a, b) => a + b.gpa, 0) / students.length).toFixed(1)
            : '0.0',
        avgAttendance: students.length
            ? Math.round(students.reduce((a, b) => a + b.attendance, 0) / students.length)
            : 0,
    }

    return (
        <StudentContext.Provider value={{ students, addStudent, updateStudent, deleteStudent, stats, toasts }}>
            {children}
        </StudentContext.Provider>
    )
}

export const useStudents = () => useContext(StudentContext)
