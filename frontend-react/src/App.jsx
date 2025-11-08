import { useState } from 'react'
import Header from './components/header'
import Footer from './components/footer'
import { Routes, Route } from 'react-router-dom'
import Home from './components/home'
import Login from './components/login'
import Register from './components/register'
import Cart from './components/Cart'
import Checkout from './components/Checkout'

function App() {
  const [cart, setCart] = useState({ cartItems: [], total: 0 });

  const handleCheckoutSuccess = () => {
    setCart({ cartItems: [], total: 0 });
  };

  return (
    <>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      <Route path="/checkout" element={<Checkout cart={cart} onCheckoutSuccess={handleCheckoutSuccess} />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App
