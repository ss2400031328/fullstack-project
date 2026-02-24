import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import { attendance } from '../../utils/data'

export default function Attendance() {
  const cols = [
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status' },
  ]
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white">
        <h2 className="text-2xl font-semibold">Attendance</h2>
      </div>
      <Card accentTop="purple">
        <Table columns={cols} data={attendance} />
      </Card>
    </div>
  )
}
