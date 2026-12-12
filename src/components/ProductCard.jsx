import { useState } from 'react';
import products from '../products.json';
import GoodSlide from './GoodSlide'
import menu from '../menu.json';

const ProductCard = ({ setCartItems }) => {
  // State to track the active category filter
  const [activeCategory, setActiveCategory] = useState('');

  // Function to handle category clicks
  const handleCategoryClick = (id) => {
    setActiveCategory((prevCategory) => (prevCategory === id ? '' : id));
  };

  // Filter products based on the active category
  const filteredProducts = activeCategory
    ? products.filter((product) => product.id === activeCategory)
    : products;

  // Function to add items to the cart
  const addToCart = (product) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item.name === product.name);
      if (existingItem) {
        // If the product already exists, increase the quantity
        return prevCart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // If it's a new product, add it to the cart with quantity 1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  return (
    <div className="w-[90%] mx-[5%]">
      <GoodSlide/>
      {/* Menu Section */}
      <div className="my-5 border-b-4 border-gray-300 pb-8">
        <div className="grid justify-center items-center text-center">
          <h2 className="text-3xl font-semibold mb-3 lg:text-start px-4">
            Explore our Menu
          </h2>
          <p className="max-w-full my-4 px-4 text-gray-600 lg:w-2/3 lg:items-start lg:text-start">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente
            in explicabo fugit perferendis mollitia duci mus nobis ullam
            consectetur ex nihil, tempora sunt obcaecati odit incidunt ab!
            Obcaecati magni dolore deserunt.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 mx-auto sm:grid-cols-4 lg:flex justify-between items-center text-center">
          {menu.map((menus, index) => (
            <div
              key={index}
              onClick={() => handleCategoryClick(menus.id)} // Add click handler
            >
              <img
                src={menus.image}
                alt={menus.id}
                loading="lazy"
                decoding="async"
                className={`cursor-pointer ${
                  activeCategory === menus.id
                    ? 'rounded-full w-16 h-16 sm:w-24 sm:h-24 mx-auto border-4 border-pink-400'
                    : 'mx-auto rounded-full w-16 h-16 sm:w-24 sm:h-24 object-cover hover:border-4 hover:border-pink-400'
                }`}
              />
              <p className="text-gray-500 mt-2">{menus.id}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            className="min-w-0 overflow-hidden shadow-sm shadow-gray-400 rounded-xl"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="w-full h-52 object-cover"
            />
            <p className="px-2 text-lg font-semibold mt-1">
              {product.name} <span></span>
            </p>
            <p className="px-2 text-gray-600 leading-4 text-sm mt-1">
              {product.description}
            </p>
            <div className='flex justify-between mb-2 px-2 items-center text-center'>
              <p className=" text-xl font-semibold mt-1">${product.price}</p>
              <button
                type="button"
                aria-label={`Add ${product.name} to cart`}
                onClick={() => addToCart(product)}
                className="inline-flex min-h-11 items-center gap-1 px-2 hover:text-pink-400 font-semibold"
              >
                <i className="bx bxs-cart text-xl" aria-hidden="true"></i>
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* App Download Section */}
      <div className="grid justify-center items-center mt-32">
        <p className="text-2xl md:text-3xl lg:text-5xl text-center font-extrabold mx-auto text-gray-600">
          For Better Experience Download
        </p>
        <p className="text-2xl md:text-3xl lg:text-5xl text-center font-extrabold mx-auto text-gray-600 mt-2">
          Luminous<span className="text-pink-400">Bakery</span> App
        </p>
        <div className="grid sm:flex justify-center items-center">
          <div className="bg-black rounded-lg mt-8 flex max-w-40 p-1">
            <p className="text-white text-4xl my-auto">
              <i className="bx bxl-play-store"></i>
            </p>
            <div>
              <p className="text-xs text-gray-200">Get it on</p>
              <p className="text-lg text-white font-semibold">Google Play</p>
            </div>
          </div>
          <div className="bg-black rounded-lg mt-8 flex sm:ml-8 max-w-40 p-1">
            <p className="text-white text-4xl my-auto">
              <i className="bx bxl-apple"></i>
            </p>
            <div>
              <p className="text-xs text-gray-200">Download on the</p>
              <p className="text-lg text-white font-semibold">App Store</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
