import Card from '../../components/common/Card'

const entries = [
  { id: 1, room: 'A-101', time: 'Mon 10:00', course: 'MATH150' },
  { id: 2, room: 'Lab-2', time: 'Wed 14:00', course: 'CS101' },
]

export default function Timetable() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-amber-500 to-amber-400 text-white">
        <h2 className="text-2xl font-semibold">Timetable</h2>
      </div>
      <div className="grid-cards md:grid-cols-2">
        {entries.map((e) => (
          <Card key={e.id} title={e.course} accentTop="amber">
            <div className="text-sm">Room: {e.room}</div>
            <div className="text-sm">Time: {e.time}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}
