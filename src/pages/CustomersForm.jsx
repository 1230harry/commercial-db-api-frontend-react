import React, {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/customers'
import FormField from '../components/FormField'

export default function CustomersForm(){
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
      nav('/customers')
    }catch(err){ alert('Save failed') }
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{id && id !== 'new' ? 'Edit' : 'New'} Customers</h1>
      <form onSubmit={save} className="mt-4 bg-white p-4 rounded shadow">
        <FormField label="Name" name="name" value={state.name} onChange={setField} type="text" />
        <FormField label="Email" name="email" value={state.email} onChange={setField} type="text" />
        <FormField label="Phone" name="phone" value={state.phone} onChange={setField} type="text" />
        <FormField label="Address ID" name="address_id" value={state.address_id} onChange={setField} type="number" />

        <div className="mt-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  )
}
