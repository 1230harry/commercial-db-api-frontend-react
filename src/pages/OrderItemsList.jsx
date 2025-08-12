import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/order_items'
import Table from '../components/Table'

export default function OrderItemsList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading order_items')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">OrderItems</h1>
        <button onClick={() => nav('/order_items/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New OrderItems</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'order_id', title:'Order_Id'},
            {key:'product_id', title:'Product_Id'},
            {key:'quantity', title:'Quantity'},
            {key:'price', title:'Price'}
          ]}
          data={items}
          onView={row => nav(`/order_items/${row.id}`)}
          onEdit={row => nav(`/order_items/${row.id}/edit`)}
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
