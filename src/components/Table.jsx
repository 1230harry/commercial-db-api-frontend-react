import React from 'react'
export default function Table({ columns, data, onEdit, onDelete, onView }){
  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            {columns.map(c => <th key={c.key} className="p-2 text-left">{c.title}</th>)}
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.id || JSON.stringify(row)} className="border-t">
              {columns.map(c => <td key={c.key} className="p-2">{String(row[c.key] ?? '')}</td>)}
              <td className="p-2">
                <button onClick={() => onView?.(row)} className="mr-2">View</button>
                <button onClick={() => onEdit?.(row)} className="mr-2">Edit</button>
                <button onClick={() => onDelete?.(row)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
