import Card from '../../components/common/Card'
import { useEffect, useState } from 'react'
import { fetchMessages } from '../../services/api'

export default function Messages() {
  const [items, setItems] = useState([])
  useEffect(() => {
    fetchMessages().then(setItems).catch(() => setItems([]))
  }, [])
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white">
        <h2 className="text-2xl font-semibold">Messages</h2>
      </div>
      <div className="grid-cards md:grid-cols-2">
        {items.map((m) => (
          <Card key={m.id} title={m.title} accentTop="purple" />
        ))}
      </div>
    </div>
  )
}
