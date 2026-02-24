import Card from '../../components/common/Card'

const records = [
  { year: '2024-2025', gpa: '3.7' },
  { year: '2025-2026', gpa: '3.8' },
]

export default function Records() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white">
        <h2 className="text-2xl font-semibold">Academic Record</h2>
      </div>
      <div className="grid-cards md:grid-cols-2">
        {records.map((r) => (
          <Card key={r.year} title={r.year} accentTop="purple">
            <div className="text-sm">GPA: {r.gpa}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}
