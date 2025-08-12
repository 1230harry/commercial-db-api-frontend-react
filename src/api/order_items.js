import client from './client'
const BASE = '/order_items'
export default {
  list: (params) => client.get(BASE, { params }).then(r => r.data),
  get: id => client.get(`${BASE}/${id}`).then(r => r.data),
  create: data => client.post(BASE, data).then(r => r.data),
  update: (id, data) => client.put(`${BASE}/${id}`, data).then(r => r.data),
  remove: id => client.delete(`${BASE}/${id}`).then(r => r.data),
}
