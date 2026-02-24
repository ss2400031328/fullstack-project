import '../../index.css'
import Card from '../../components/common/Card'

const resources = [
  { id: 'R-1', name: 'Lab A', status: 'Available' },
  { id: 'R-2', name: 'Projector 2', status: 'In Use' },
]

export default function AdministDashboard() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-amber-500 to-amber-400 text-white">
        <h2 className="text-2xl font-semibold">Resource Management</h2>
      </div>
      <div className="grid-cards md:grid-cols-2">
        {resources.map((r) => (
          <Card key={r.id} title={r.name} accentTop="amber">
            <div className="text-sm">ID: {r.id}</div>
            <div className="text-sm">Status: {r.status}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}
