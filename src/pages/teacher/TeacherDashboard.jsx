import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import { classes } from '../../utils/data'

export default function TeacherDashboard() {
  const cols = [
    { key: 'id', label: 'Class ID' },
    { key: 'name', label: 'Class Name' },
    { key: 'students', label: 'Students' },
    { key: 'schedule', label: 'Schedule' },
  ]
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <h2 className="text-2xl font-semibold">My Classes</h2>
      </div>
      <Card accentTop="green">
        <Table columns={cols} data={classes} />
      </Card>
    </div>
  )
}
