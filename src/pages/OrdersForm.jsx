import React, {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/orders'
import FormField from '../components/FormField'

export default function OrdersForm(){
  const { id } = useParams()
  const nav = useNavigate()
  const [state, setState] = useState({})

  useEffect(()=>{
    if(id && id !== 'new'){
      api.get(id).then(d=>setState(d)).catch(()=>alert('Not found'))
    }
  },[id])

  function setField(k, v){ setState(s => ({...s, [k]: v})) }

  async function save(e){
    e.preventDefault()
    try{
      if(id && id !== 'new') await api.update(id, state)
      else await api.create(state)
      nav('/orders')
    }catch(err){ alert('Save failed') }
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{id && id !== 'new' ? 'Edit' : 'New'} Orders</h1>
      <form onSubmit={save} className="mt-4 bg-white p-4 rounded shadow">
        <FormField label="Customer ID" name="customer_id" value={state.customer_id} onChange={setField} type="number" />
        <FormField label="Total Amount" name="total_amount" value={state.total_amount} onChange={setField} type="number" />
        <FormField label="Status" name="status" value={state.status} onChange={setField} type="text" />
        <FormField label="Created At" name="created_at" value={state.created_at} onChange={setField} type="text" />

        <div className="mt-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  )
}
