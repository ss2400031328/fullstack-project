import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import { grades } from '../../utils/data'

export default function Grades() {
  const cols = [
    { key: 'course', label: 'Course' },
    { key: 'grade', label: 'Grade' },
  ]
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <h2 className="text-2xl font-semibold">Grades</h2>
      </div>
      <Card accentTop="green">
        <Table columns={cols} data={grades} />
      </Card>
    </div>
  )
}
