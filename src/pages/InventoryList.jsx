import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/inventory'
import Table from '../components/Table'

export default function InventoryList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading inventory')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Inventory</h1>
        <button onClick={() => nav('/inventory/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Inventory</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'product_id', title:'Product_Id'},
            {key:'warehouse_id', title:'Warehouse_Id'},
            {key:'quantity', title:'Quantity'},
            {key:'last_updated', title:'Last_Updated'}
          ]}
          data={items}
          onView={row => nav(`/inventory/${row.id}`)}
          onEdit={row => nav(`/inventory/${row.id}/edit`)}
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
