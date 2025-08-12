import React from 'react'
import { Link } from 'react-router-dom'
export default function Navbar(){
  return (
    <nav className="bg-white shadow p-4 flex gap-4">
      <Link to="/" className="font-bold">Commercial DB</Link>
      <Link to="/products">Products</Link>
      <Link to="/categories">Categories</Link>
      <Link to="/customers">Customers</Link>
      <Link to="/orders">Orders</Link>
      <Link to="/suppliers">Suppliers</Link>
    </nav>
  )
}
