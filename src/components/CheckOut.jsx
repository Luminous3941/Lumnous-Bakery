import React, { useState } from "react";

const CheckOut = ({ cartItems }) => {
  // State to track the checkbox and success div
  const [isReturningCustomer, setIsReturningCustomer] = useState(false);

  // Toggle the checkbox value
  const handleCheckboxChange = () => {
    setIsReturningCustomer(!isReturningCustomer);
  };

  // Calculate subtotal
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Constants for fees
  const deliveryFee = 6; // Example fixed delivery fee
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee;

  return (
    <div className="w-[90] mx-[5%] my-40 flex flex-wrap justify-between relative">
      {/* Main Form */}
      <section className="w-[55%]">
        <input
          type="checkbox"
          className="mr-2 mb-4"
          onChange={handleCheckboxChange}
          checked={isReturningCustomer}
        />
        <span>Returning Customer?</span>

        {!isReturningCustomer && (
          <div className="new ">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold text-2xl">Delivery Information</h3>
              <div className="bg-orange-400 rounded-2xl cursor-pointer py-1 px-2">
                Save Information
              </div>
            </div>
            <div className="flex flex-wrap justify-between w-[100%]">
              <div className="flex flex-col mb-3 w-[49%]">
                <input
                  type="text"
                  placeholder="First Name"
                  className="border p-3 rounded"
                />
              </div>
              <div className="flex flex-col mb-3 w-[49%]">
                <input
                  type="text"
                  placeholder="Last Name"
                  className="border p-3 rounded"
                />
              </div>
              <div className="flex flex-col mb-3 w-[100%]">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="border p-3 rounded"
                />
              </div>
              <div className="flex flex-col mb-3 w-[100%]">
                <input
                  type="text"
                  placeholder="Home Address"
                  className="border p-3 rounded"
                />
              </div>
              <div className="flex flex-col mb-3 w-[49%]">
                <input
                  type="text"
                  placeholder="City"
                  className="border p-3 rounded"
                />
              </div>
              <div className="flex flex-col mb-3 w-[49%]">
                <input
                  type="text"
                  placeholder="State"
                  className="border p-3 rounded"
                />
              </div>
              <div className="flex flex-col mb-3 w-[49%]">
                <input
                  type="text"
                  placeholder="Zip Code"
                  className="border p-3 rounded"
                />
              </div>
              <div className="flex flex-col mb-3 w-[49%]">
                <input
                  type="text"
                  placeholder="Phone"
                  className="border p-3 rounded"
                />
              </div>
            </div>
          </div>
        )}

        {isReturningCustomer && (
          <div className="">
            <div className="flex justify-between mb-4 returning">
              <h3 className="font-bold text-2xl">Delivery Information</h3>
              <div className="bg-orange-400 rounded-xl cursor-pointer py-1 px-3">
                Edit
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-semibold">Luminous Larry</p>
              <p>Taiwo Oladiran Strt, Ijegun, Lagos State</p>
              <p>+234 9039413863</p>
              <p>Luminous3941@gmail.com</p>
            </div>
          </div>
        )}
      </section>

      {/* Cart Totals */}
      <section className="w-[35%] ml-8">
        <div className="">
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
          <a
            href="#"
            className="bg-orange-400 rounded-lg px-4 py-2 text-white font-semibold"
          >
            Proceed to Checkout
          </a>
        </div>
      </section>
    </div>
  );
};

export default CheckOut;
