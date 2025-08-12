import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/payments'
import Table from '../components/Table'

export default function PaymentsList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading payments')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Payments</h1>
        <button onClick={() => nav('/payments/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Payments</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'order_id', title:'Order_Id'},
            {key:'amount', title:'Amount'},
            {key:'method', title:'Method'},
            {key:'status', title:'Status'}
          ]}
          data={items}
          onView={row => nav(`/payments/${row.id}`)}
          onEdit={row => nav(`/payments/${row.id}/edit`)}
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
