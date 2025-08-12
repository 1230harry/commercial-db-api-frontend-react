import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/warehouses'
import Table from '../components/Table'

export default function WarehousesList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading warehouses')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Warehouses</h1>
        <button onClick={() => nav('/warehouses/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Warehouses</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'name', title:'Name'},
            {key:'location', title:'Location'}
          ]}
          data={items}
          onView={row => nav(`/warehouses/${row.id}`)}
          onEdit={row => nav(`/warehouses/${row.id}/edit`)}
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
