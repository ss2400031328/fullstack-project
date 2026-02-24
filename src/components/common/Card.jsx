export default function Card({ title, children, className = '', accentTop }) {
  
  const accent = accentTop
    ? {
        blue: 'border-t-4 border-blue-600',
        green: 'border-t-4 border-green-600',
        purple: 'border-t-4 border-purple-600',
        amber: 'border-t-4 border-amber-500',
        indigo: 'border-t-4 border-indigo-600',
      }[accentTop] || ''
    : ''
  return (
    <div className={`card ${accent} ${className}`}>
      {title ? <h3 className="text-lg font-semibold mb-3">{title}</h3> : null}
      <div>{children}</div>
    </div>
  )
}
