import { NavLink } from 'react-router-dom';
import { cartTotals, formatPrice, lineTotal } from '../cart';

const CartPage = ({ cartItems, updateCart }) => {
  const { subtotal, deliveryFee, total } = cartTotals(cartItems);

  const handleQuantityChange = (name, delta) => {
    updateCart(prevCart => prevCart.map(item => (
      item.name === name
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    )));
  };

  const handleRemoveItem = (name) => {
    updateCart(prevCart => prevCart.filter(item => item.name !== name));
  };

  if (!cartItems.length) {
    return (
      <main className="w-[90%] max-w-7xl mx-auto mt-28 mb-16 sm:mt-36">
        <h1 className="text-2xl font-bold mb-3">Your cart is empty</h1>
        <NavLink to="/" className="inline-block bg-orange-400 rounded-lg px-4 py-2 text-white font-semibold">
          Browse the menu
        </NavLink>
      </main>
    );
  }

  return (
    <main className="w-[90%] max-w-7xl mx-auto mt-28 mb-16 sm:mt-36">
      <h1 className="text-2xl font-bold mb-4">Your cart</h1>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start">
        <ul className="grid gap-3">
          {cartItems.map(item => (
            <li key={item.name} className="grid min-w-0 grid-cols-2 items-center gap-3 rounded-lg border border-gray-200 p-3 text-gray-700 sm:p-4">
              <div className="flex min-w-0 items-center gap-3 col-span-2">
                <img src={item.image} width="64" height="48" loading="lazy" decoding="async" className="w-16 h-12 rounded object-cover shrink-0" alt="" />
                <p className="font-semibold break-words">{item.name}</p>
              </div>
              <p><span className="block text-sm text-gray-600">Unit price</span>{formatPrice(lineTotal({ ...item, quantity: 1 }))}</p>
              <div className="flex items-center gap-2 justify-self-end">
                <button type="button" className="min-h-11 min-w-11 px-2 bg-gray-100 rounded-md hover:bg-pink-100 disabled:opacity-50" disabled={item.quantity <= 1} aria-label={`Decrease quantity of ${item.name}`} onClick={() => handleQuantityChange(item.name, -1)}>−</button>
                <span aria-label={`Quantity of ${item.name}`}>{item.quantity}</span>
                <button type="button" className="min-h-11 min-w-11 px-2 bg-gray-100 rounded-md hover:bg-pink-100" aria-label={`Increase quantity of ${item.name}`} onClick={() => handleQuantityChange(item.name, 1)}>+</button>
              </div>
              <p><span className="block text-sm text-gray-600">Item total</span>{formatPrice(lineTotal(item))}</p>
              <button type="button" className="justify-self-end min-h-11 px-2 text-red-700 hover:underline" aria-label={`Remove ${item.name}`} onClick={() => handleRemoveItem(item.name)}>
                <i className="bx bxs-trash-alt" aria-hidden="true"></i>
                <span className="ml-1">Remove</span>
              </button>
            </li>
          ))}
        </ul>
        <section className="rounded-lg border border-gray-200 bg-gray-50 p-4 sm:p-6">
          <h2 className="text-xl font-bold mb-4">Cart Totals</h2>
          <dl className="space-y-2 text-gray-600" aria-live="polite">
            <div className="flex justify-between border-b pb-2"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery Fee</dt><dd>{formatPrice(deliveryFee)}</dd></div>
            <div className="flex justify-between font-semibold"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          <NavLink to="/checkout" className="inline-flex min-h-11 w-full items-center justify-center mt-4 bg-orange-400 rounded-lg px-4 py-2 text-gray-900 font-semibold">
            Proceed to Checkout
          </NavLink>
        </section>
      </div>
    </main>
  );
};

export default CartPage;
