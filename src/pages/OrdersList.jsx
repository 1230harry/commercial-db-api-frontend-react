import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/orders'
import Table from '../components/Table'

export default function OrdersList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading orders')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Orders</h1>
        <button onClick={() => nav('/orders/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Orders</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'customer_id', title:'Customer_Id'},
            {key:'total_amount', title:'Total_Amount'},
            {key:'status', title:'Status'},
            {key:'created_at', title:'Created_At'}
          ]}
          data={items}
          onView={row => nav(`/orders/${row.id}`)}
          onEdit={row => nav(`/orders/${row.id}/edit`)}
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
