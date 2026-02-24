export default function FormField({ label, type = 'text', value, onChange, placeholder, name, className = '' }) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`form-field ${className}`}
      />
    </div>
  )
}
