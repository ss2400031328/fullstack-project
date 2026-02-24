import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import { users } from '../../utils/data'

export default function Students() {
  const cols = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
  ]
  const data = users.filter((u) => u.role === 'Student')
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <h2 className="text-2xl font-semibold">Students</h2>
      </div>
      <Card accentTop="green">
        <Table columns={cols} data={data} />
      </Card>
    </div>
  )
}
