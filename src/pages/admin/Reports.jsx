import '../../index.css'
import Card from '../../components/common/Card'

const reports = [
  { id: 'RPT-001', name: 'Monthly Attendance', date: '2026-01-31' },
  { id: 'RPT-002', name: 'Grade Distribution', date: '2026-01-31' },
  { id: 'RPT-003', name: 'Course Enrollment', date: '2026-01-31' },
]

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <h2 className="text-2xl font-semibold">Reports</h2>
      </div>
      <div className="grid-cards">
        {reports.map((r) => (
          <Card key={r.id} title={r.name} accentTop="blue">
            <div className="text-sm text-gray-600 mb-2">{r.id}</div>
            <div className="text-sm">Date: {r.date}</div>
            <a href="#" className="link text-sm mt-3 inline-block">
              View
            </a>
          </Card>
        ))}
      </div>
    </div>
  )
}
