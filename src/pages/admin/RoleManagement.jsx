import Card from '../../components/common/Card'
import Table from '../../components/common/Table'

const rolesData = [
  { name: 'Admin', permissions: 'All' },
  { name: 'Teacher', permissions: 'Classes, Attendance, Grades' },
  { name: 'Student', permissions: 'Courses, Grades, Messages' },
  { name: 'Administrator', permissions: 'Resources, Scheduling, Timetable' },
]

export default function RoleManagement() {
  const cols = [
    { key: 'name', label: 'Role' },
    { key: 'permissions', label: 'Permissions' },
  ]
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <h2 className="text-2xl font-semibold">Role Management</h2>
      </div>
      <Card accentTop="blue">
        <Table columns={cols} data={rolesData} />
      </Card>
    </div>
  )
}
