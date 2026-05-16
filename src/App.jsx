import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Marketplace from './pages/Marketplace'
import RepairService from './pages/RepairService'
import Customizer from './pages/Customizer'
import Auth from './pages/Auth'
import Cart from './pages/Cart'
import OrderTracking from './pages/OrderTracking'
import { useStore } from './store'
import './index.css'
import DualSenseCustomizer from "./DualSenseCustomizer/DualSenseCustomizer.jsx";

export default function App() {
  const { user } = useStore()
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={user ? <Navigate to="/" /> : <Auth />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="repair" element={<RepairService />} />
          <Route path="customize" element={<Customizer />} />
          <Route path="dual" element={<DualSenseCustomizer height="700px"/>} />
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<OrderTracking />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
