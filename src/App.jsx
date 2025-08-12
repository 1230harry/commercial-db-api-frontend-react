import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import AddressesList from './pages/AddressesList'
import AddressesForm from './pages/AddressesForm'
import AddressesDetail from './pages/AddressesDetail'
import CategoriesList from './pages/CategoriesList'
import CategoriesForm from './pages/CategoriesForm'
import CategoriesDetail from './pages/CategoriesDetail'
import CustomersList from './pages/CustomersList'
import CustomersForm from './pages/CustomersForm'
import CustomersDetail from './pages/CustomersDetail'
import InventoryList from './pages/InventoryList'
import InventoryForm from './pages/InventoryForm'
import InventoryDetail from './pages/InventoryDetail'
import OrdersList from './pages/OrdersList'
import OrdersForm from './pages/OrdersForm'
import OrdersDetail from './pages/OrdersDetail'
import OrderItemsList from './pages/OrderItemsList'
import OrderItemsForm from './pages/OrderItemsForm'
import OrderItemsDetail from './pages/OrderItemsDetail'
import PaymentsList from './pages/PaymentsList'
import PaymentsForm from './pages/PaymentsForm'
import PaymentsDetail from './pages/PaymentsDetail'
import ProductsList from './pages/ProductsList'
import ProductsForm from './pages/ProductsForm'
import ProductsDetail from './pages/ProductsDetail'
import SuppliersList from './pages/SuppliersList'
import SuppliersForm from './pages/SuppliersForm'
import SuppliersDetail from './pages/SuppliersDetail'
import UsersList from './pages/UsersList'
import UsersForm from './pages/UsersForm'
import UsersDetail from './pages/UsersDetail'
import WarehousesList from './pages/WarehousesList'
import WarehousesForm from './pages/WarehousesForm'
import WarehousesDetail from './pages/WarehousesDetail'

export default function App(){
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<div className="p-4">Welcome to Commercial DB Frontend</div>} />
        <Route path='/addresses' element={<AddressesList/>} />
        <Route path='/addresses/new' element={<AddressesForm/>} />
        <Route path='/addresses/:id/edit' element={<AddressesForm/>} />
        <Route path='/addresses/:id' element={<AddressesDetail/>} />
        <Route path='/categories' element={<CategoriesList/>} />
        <Route path='/categories/new' element={<CategoriesForm/>} />
        <Route path='/categories/:id/edit' element={<CategoriesForm/>} />
        <Route path='/categories/:id' element={<CategoriesDetail/>} />
        <Route path='/customers' element={<CustomersList/>} />
        <Route path='/customers/new' element={<CustomersForm/>} />
        <Route path='/customers/:id/edit' element={<CustomersForm/>} />
        <Route path='/customers/:id' element={<CustomersDetail/>} />
        <Route path='/inventory' element={<InventoryList/>} />
        <Route path='/inventory/new' element={<InventoryForm/>} />
        <Route path='/inventory/:id/edit' element={<InventoryForm/>} />
        <Route path='/inventory/:id' element={<InventoryDetail/>} />
        <Route path='/orders' element={<OrdersList/>} />
        <Route path='/orders/new' element={<OrdersForm/>} />
        <Route path='/orders/:id/edit' element={<OrdersForm/>} />
        <Route path='/orders/:id' element={<OrdersDetail/>} />
        <Route path='/order_items' element={<OrderItemsList/>} />
        <Route path='/order_items/new' element={<OrderItemsForm/>} />
        <Route path='/order_items/:id/edit' element={<OrderItemsForm/>} />
        <Route path='/order_items/:id' element={<OrderItemsDetail/>} />
        <Route path='/payments' element={<PaymentsList/>} />
        <Route path='/payments/new' element={<PaymentsForm/>} />
        <Route path='/payments/:id/edit' element={<PaymentsForm/>} />
        <Route path='/payments/:id' element={<PaymentsDetail/>} />
        <Route path='/products' element={<ProductsList/>} />
        <Route path='/products/new' element={<ProductsForm/>} />
        <Route path='/products/:id/edit' element={<ProductsForm/>} />
        <Route path='/products/:id' element={<ProductsDetail/>} />
        <Route path='/suppliers' element={<SuppliersList/>} />
        <Route path='/suppliers/new' element={<SuppliersForm/>} />
        <Route path='/suppliers/:id/edit' element={<SuppliersForm/>} />
        <Route path='/suppliers/:id' element={<SuppliersDetail/>} />
        <Route path='/users' element={<UsersList/>} />
        <Route path='/users/new' element={<UsersForm/>} />
        <Route path='/users/:id/edit' element={<UsersForm/>} />
        <Route path='/users/:id' element={<UsersDetail/>} />
        <Route path='/warehouses' element={<WarehousesList/>} />
        <Route path='/warehouses/new' element={<WarehousesForm/>} />
        <Route path='/warehouses/:id/edit' element={<WarehousesForm/>} />
        <Route path='/warehouses/:id' element={<WarehousesDetail/>} />
      </Routes>
    </div>
  )
}
