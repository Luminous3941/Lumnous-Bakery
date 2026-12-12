import React, { useState } from 'react';
import {NavLink} from "react-router-dom"

const CartPage = ({ cartItems, updateCart }) => {
  // Calculate subtotal
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Handle quantity adjustment
  const handleQuantityChange = (name, delta) => {
    updateCart((prevCart) =>
      prevCart.map((item) =>
        item.name === name
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  // Handle item removal
  const handleRemoveItem = (name) => {
    updateCart((prevCart) => prevCart.filter((item) => item.name !== name));
  };

  // Constants for fees
  const deliveryFee = 6;
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee;

  return (
    <div>
      <div className="w-[90%] mx-[5%] my-40">
        {/* Header */}
        <div className="flex justify-between items-start text-gray-400 mb-3">
          <p className="w-[20%]">Items</p>
          <p className="w-[20%]">Name</p>
          <p className="w-[15%]">Price</p>
          <p className="w-[15%]">Quantity</p>
          <p className="w-[15%]">Total</p>
          <p className="w-[15%]">Remove</p>
        </div>

        {/* Cart Items */}
        <div>
          {cartItems.map((item, index) => (
            <div key={index} className="flex justify-between items-start text-gray-400 mb-4">
              <div className="w-[20%]">
                <img src={item.image} className="w-16 h-10 object-cover" alt={item.name} />
              </div>
              <p className="w-[20%]">{item.name}</p>
              <p className="w-[15%]">${item.price}</p>
              <div className="w-[15%] flex items-center">
                <button
                  className="px-2 py-1 bg-gray-200 rounded-md"
                  onClick={() => handleQuantityChange(item.name, -1)}
                >
                  -
                </button>
                <p className="mx-2">{item.quantity}</p>
                <button
                  className="px-2 py-1 bg-gray-200 rounded-md"
                  onClick={() => handleQuantityChange(item.name, 1)}
                >
                  +
                </button>
              </div>
              <p className="w-[15%]">${(item.price * item.quantity)}</p>
              <p className="w-[15%]">
                <i
                  className="bx bxs-trash-alt cursor-pointer text-red-500"
                  onClick={() => handleRemoveItem(item.name)}
                ></i>
              </p>
            </div>
          ))}
        </div>

        {/* Totals and Promo Section */}
        <div className="flex justify-between mt-14">
          {/* Cart Totals */}
          <div className="w-[40%]">
            <p className="text-xl font-bold mb-4">Cart Totals</p>
            <div className="flex justify-between text-gray-400 border-b-2 pb-2 border-gray-300 mb-2">
              <p>Subtotal</p>
              <p>${subtotal}</p>
            </div>
            <div className="flex justify-between text-gray-400 mb-3">
              <p>Delivery Fee</p>
              <p>${deliveryFee}</p>
            </div>
            <div className="flex justify-between text-gray-600 mb-4">
              <p>Total</p>
              <p>${total}</p>
            </div>
            <NavLink to='/checkout'
              href="#"
              className="bg-orange-400 rounded-lg px-4 py-2 text-white font-semibold"
            >
              Proceed to Checkout
            </NavLink>
          </div>

          {/* Promo Code */}
          <div className="w-[50%]">
            <p className="text-gray-400 mb-2">If you have a promo code, enter it here</p>
            <div className="bg-gray-400 flex justify-between rounded-lg w-full">
              <input
                type="text"
                placeholder="Promo code"
                className="bg-gray-200 px-2 rounded-l-md py-2 w-[70%]"
              />
              <a
                href="#"
                className="bg-black rounded-lg px-4 text-center py-2 w-[30%] text-white font-semibold"
              >
                Submit
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
