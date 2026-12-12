import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Header'
// import GoodSlide from './components/GoodSlide'
import ProductCard from './components/ProductCard/'
import Footer from './components/Footer'
import CheckOut from './components/CheckOut';
import CartPage from './components/CartPage';
import Header from './components/Header';
// import CartPage from './components/CartPage'


const App = () => {
  const [cartItems, setCartItems] = useState([]);

  return (
    <div className=''>
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<ProductCard cartItems={cartItems} setCartItems={setCartItems}/>}></Route>
          <Route path='/cart' element={<CartPage cartItems={cartItems} setCartItems={setCartItems}/>}></Route>
          <Route path='/checkout' element={<CheckOut cartItems={cartItems} setCartItems={setCartItems}/>}></Route>
        </Routes>
        <Footer/>
      </Router>    
    </div>


  )
}

export default App
