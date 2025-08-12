import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/addresses'
import Table from '../components/Table'

export default function AddressesList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading addresses')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Addresses</h1>
        <button onClick={() => nav('/addresses/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Addresses</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'street', title:'Street'},
            {key:'city', title:'City'},
            {key:'state', title:'State'},
            {key:'postal_code', title:'Postal_Code'}
          ]}
          data={items}
          onView={row => nav(`/addresses/${row.id}`)}
          onEdit={row => nav(`/addresses/${row.id}/edit`)}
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
