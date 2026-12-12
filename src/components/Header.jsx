import React from 'react';
import {Link} from 'react-router-dom'

const Header = () => {
  return (
    <header className="w-[90%] mx-[5%] bg-white bg-opacity-90 fixed z-50 top-0 ">
      <nav className="flex justify-between items-center h-[74px] ">
        <div className="text-3xl font-bold text-gray-800">Luminous 
          <span className='text-pink-400 '>Bakery</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <Link to='/' className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Home</Link>
          <a  className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Categories
            <span className="text-gray-800 align-middle mb-1"><i class='bx bx-caret-down'></i></span>
          </a>
          <a href="#products" className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Products</a>
          <a href="#contact" className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Contact Us</a>
        </div>
        <div className="flex items-center">
          <a className="text-gray-800 ml-5 text-lg font-semibold hover:text-pink-400 transition ease-in duration-300"><i class='bx bx-search'></i></a>
          <a className="text-gray-800 ml-5 text-lg font-semibold hover:text-pink-400 transition ease-in duration-300"><i class='bx bxs-user'></i></a>
          <Link to='/cart' className="text-gray-800 ml-5 text-lg font-semibold hover:text-pink-400 transition ease-in duration-300"><i class='bx bxs-cart'></i></Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
