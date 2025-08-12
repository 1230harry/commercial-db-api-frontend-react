import React, {useEffect, useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/products'

export default function ProductsDetail(){
  const { id } = useParams()
  const nav = useNavigate()
  const [item, setItem] = useState(null)
  useEffect(()=>{ api.get(id).then(d=>setItem(d)).catch(()=>alert('Not found')) },[id])
  if(!item) return <div className="p-4">Loading...</div>
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{ item.name || item.title || 'Products ' + id }</h1>
      <div className="mt-2 bg-white p-4 rounded shadow">
        <pre>{JSON.stringify(item, null, 2)}</pre>
        <div className="mt-4">
          <button onClick={() => nav(`/products/${id}/edit`)} className="mr-2">Edit</button>
          <button onClick={async () => { if(confirm('Delete?')){ await api.remove(id); nav('/products') }}}>Delete</button>
        </div>
      </div>
    </div>
  )
}
