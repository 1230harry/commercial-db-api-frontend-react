import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/suppliers'
import Table from '../components/Table'

export default function SuppliersList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading suppliers')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Suppliers</h1>
        <button onClick={() => nav('/suppliers/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Suppliers</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'name', title:'Name'},
            {key:'contact_info', title:'Contact_Info'},
            {key:'address_id', title:'Address_Id'}
          ]}
          data={items}
          onView={row => nav(`/suppliers/${row.id}`)}
          onEdit={row => nav(`/suppliers/${row.id}/edit`)}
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
