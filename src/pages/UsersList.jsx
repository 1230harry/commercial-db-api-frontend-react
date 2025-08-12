import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/users'
import Table from '../components/Table'

export default function UsersList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function load(){
    setLoading(true)
    try{
      const data = await api.list()
      setItems(data)
    }catch(e){
      alert('Error loading users')
    }finally{setLoading(false)}
  }

  useEffect(()=>{load()},[])

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Users</h1>
        <button onClick={() => nav('/users/new')} className="px-3 py-1 bg-blue-600 text-white rounded">New Users</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <Table
          columns={[
            {key:'username', title:'Username'},
            {key:'email', title:'Email'},
            {key:'password', title:'Password'},
            {key:'admin', title:'Admin'}
          ]}
          data={items}
          onView={row => nav(`/users/${row.id}`)}
          onEdit={row => nav(`/users/${row.id}/edit`)}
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
