import '../../index.css'
import Card from '../../components/common/Card'

const reports = [
  { id: 'ADM-01', name: 'Resource Utilization' },
  { id: 'ADM-02', name: 'Maintenance Schedule' },
]

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-amber-500 to-amber-400 text-white">
        <h2 className="text-2xl font-semibold">Reports</h2>
      </div>
      <div className="grid-cards md:grid-cols-2">
        {reports.map((r) => (
          <Card key={r.id} title={r.name} accentTop="amber">
            <div className="text-sm">ID: {r.id}</div>
            <a href="#" className="link text-sm mt-2 inline-block">
              View
            </a>
          </Card>
        ))}
      </div>
    </div>
  )
}
