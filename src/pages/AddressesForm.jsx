import React, {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/addresses'
import FormField from '../components/FormField'

export default function AddressesForm(){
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
      nav('/addresses')
    }catch(err){ alert('Save failed') }
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{id && id !== 'new' ? 'Edit' : 'New'} Addresses</h1>
      <form onSubmit={save} className="mt-4 bg-white p-4 rounded shadow">
        <FormField label="Street" name="street" value={state.street} onChange={setField} type="text" />
        <FormField label="City" name="city" value={state.city} onChange={setField} type="text" />
        <FormField label="State" name="state" value={state.state} onChange={setField} type="text" />
        <FormField label="Postal Code" name="postal_code" value={state.postal_code} onChange={setField} type="text" />
        <FormField label="Country" name="country" value={state.country} onChange={setField} type="text" />

        <div className="mt-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  )
}
