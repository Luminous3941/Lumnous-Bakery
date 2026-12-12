import {Link} from 'react-router-dom'

const Header = ({ cartCount }) => {
  return (
    <header className="w-[90%] mx-[5%] bg-white bg-opacity-90 fixed z-50 top-0 ">
      <nav className="flex justify-between items-center h-[74px] ">
        <div className="text-xl sm:text-3xl font-bold text-gray-800">Luminous{' '}
          <span className='text-pink-400 '>Bakery</span>
        </div>
        <div className="hidden lg:flex space-x-8">
          <Link to='/' className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Home</Link>
          <a  className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Categories
            <span className="text-gray-800 align-middle mb-1"><i className='bx bx-caret-down'></i></span>
          </a>
          <a href="#products" className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Products</a>
          <a href="#contact" className="text-gray-800 text-lg font-semibold transition ease-in duration-300 hover:border-pink-400 hover:border-b-4">Contact Us</a>
        </div>
        <div className="flex items-center">
          <a className="text-gray-800 ml-5 text-lg font-semibold hover:text-pink-400 transition ease-in duration-300"><i className='bx bx-search'></i></a>
          <a className="text-gray-800 ml-5 text-lg font-semibold hover:text-pink-400 transition ease-in duration-300"><i className='bx bxs-user'></i></a>
          <Link to='/cart' aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`} className="text-gray-800 ml-5 text-lg font-semibold hover:text-pink-400 transition ease-in duration-300"><i className='bx bxs-cart' aria-hidden="true"></i>{cartCount > 0 && <span className="ml-1 align-top text-xs bg-pink-100 rounded-full px-1.5">{cartCount}</span>}</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
