import { useStudents } from '../context/StudentContext'

const STAT_CARDS = [
    {
        key: 'total',
        label: 'Total Students',
        icon: '🎓',
        accentColor: '#6366f1',
        bg: 'rgba(99,102,241,0.12)',
    },
    {
        key: 'active',
        label: 'Active Students',
        icon: '✅',
        accentColor: '#10b981',
        bg: 'rgba(16,185,129,0.12)',
    },
    {
        key: 'avgGpa',
        label: 'Average GPA',
        icon: '📊',
        accentColor: '#0ea5e9',
        bg: 'rgba(14,165,233,0.12)',
    },
    {
        key: 'avgAttendance',
        label: 'Avg Attendance',
        icon: '📅',
        accentColor: '#f59e0b',
        bg: 'rgba(245,158,11,0.12)',
        suffix: '%',
    },
]

export default function StatCards() {
    const { stats } = useStudents()

    return (
        <div className="stats-grid">
            {STAT_CARDS.map(card => (
                <div
                    key={card.key}
                    className="stat-card"
                    style={{ '--accent-color': card.accentColor }}
                >
                    <div className="stat-icon" style={{ background: card.bg }}>
                        {card.icon}
                    </div>
                    <div className="stat-info">
                        <div className="stat-value">
                            {stats[card.key]}{card.suffix || ''}
                        </div>
                        <div className="stat-label">{card.label}</div>
                    </div>
                </div>
            ))}
        </div>
    )
}
