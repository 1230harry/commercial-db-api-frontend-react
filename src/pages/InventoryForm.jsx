import React, {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/inventory'
import FormField from '../components/FormField'

export default function InventoryForm(){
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
      nav('/inventory')
    }catch(err){ alert('Save failed') }
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{id && id !== 'new' ? 'Edit' : 'New'} Inventory</h1>
      <form onSubmit={save} className="mt-4 bg-white p-4 rounded shadow">
        <FormField label="Product ID" name="product_id" value={state.product_id} onChange={setField} type="number" />
        <FormField label="Warehouse ID" name="warehouse_id" value={state.warehouse_id} onChange={setField} type="number" />
        <FormField label="Quantity" name="quantity" value={state.quantity} onChange={setField} type="number" />
        <FormField label="Last Updated" name="last_updated" value={state.last_updated} onChange={setField} type="text" />

        <div className="mt-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  )
}
