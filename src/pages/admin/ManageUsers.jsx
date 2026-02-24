import '../../index.css'
import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import { users } from '../../utils/data'
import Button from '../../components/common/Button'

export default function ManageUsers() {
  const cols = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
  ]
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-xl p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <h2 className="text-2xl font-semibold">Manage Users</h2>
        <Button variant="indigo">Add User</Button>
      </div>
      <Card accentTop="blue">
        <Table columns={cols} data={users} />
      </Card>
    </div>
  )
}
