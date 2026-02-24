import '../../index.css'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'

const assignments = [
  { id: 'A1', title: 'Algebra Worksheet', due: '2026-02-20' },
  { id: 'A2', title: 'Lab Report', due: '2026-02-25' },
]

export default function Assignments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-xl p-4 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <h2 className="text-2xl font-semibold">Assignments</h2>
        <Button variant="success">Create Assignment</Button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {assignments.map((a) => (
          <Card key={a.id} title={a.title} accentTop="green">
            <div className="text-sm">Due: {a.due}</div>
            <a href="#" className="link text-sm mt-3 inline-block">
              Open
            </a>
          </Card>
        ))}
      </div>
    </div>
  )
}
