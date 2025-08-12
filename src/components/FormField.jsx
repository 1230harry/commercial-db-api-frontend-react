import React from 'react'
export default function FormField({ label, name, value, onChange, type='text' }){
  return (
    <div className="mb-3">
      <label className="block text-sm font-medium">{label}</label>
      <input
        name={name}
        value={value || ''}
        onChange={e => onChange(name, e.target.value)}
        type={type}
        className="mt-1 block w-full border rounded p-2"
      />
    </div>
  )
}
