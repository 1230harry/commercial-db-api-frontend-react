import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/categories'
import Table from '../components/Table'

export default function CategoriesList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading categories')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Categories</h1>
        <button onClick={() => nav('/categories/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Categories</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'name', title:'Name'},
            {key:'description', title:'Description'}
          ]}
          data={items}
          onView={row => nav(`/categories/${row.id}`)}
          onEdit={row => nav(`/categories/${row.id}/edit`)}
          onDelete={async row => {
            if(!confirm('Delete?')) return
            await api.remove(row.id)
            load()
          }}
        />
      )}
    </div>
  )
}
