import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import { courses } from '../../utils/data'

export default function StudentDashboard() {
  const cols = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Course' },
    { key: 'credits', label: 'Credits' },
  ]
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white">
        <h2 className="text-2xl font-semibold">My Courses</h2>
      </div>
      <Card accentTop="purple">
        <Table columns={cols} data={courses} />
      </Card>
    </div>
  )
}
