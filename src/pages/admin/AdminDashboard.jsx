import '../../index.css'
import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import { stats, users } from '../../utils/data'

export default function AdminDashboard() {
  const cols = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
  ]
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
        <div className="text-sm opacity-90">Overview</div>
      </div>
      <div className="grid-cards">
        {stats.map((s) => (
          <Card key={s.label} title={s.label} accentTop="blue">
            <div className="stat-value">{s.value}</div>
          </Card>
        ))}
      </div>
      <Card title="Recent Users" accentTop="blue">
        <Table columns={cols} data={users} />
      </Card>
    </div>
  )
}
