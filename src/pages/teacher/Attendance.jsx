import Card from '../../components/common/Card'
import Table from '../../components/common/Table'

const data = [
  { date: '2026-02-10', present: 28, absent: 2 },
  { date: '2026-02-11', present: 27, absent: 3 },
  { date: '2026-02-12', present: 29, absent: 1 },
]

export default function Attendance() {
  const cols = [
    { key: 'date', label: 'Date' },
    { key: 'present', label: 'Present' },
    { key: 'absent', label: 'Absent' },
  ]
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <h2 className="text-2xl font-semibold">Attendance</h2>
      </div>
      <Card accentTop="green">
        <Table columns={cols} data={data} />
      </Card>
    </div>
  )
}
