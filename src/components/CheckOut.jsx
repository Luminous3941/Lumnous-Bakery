import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cartTotals, formatPrice, lineTotal } from '../cart';

const fields = [
  { name: 'firstName', label: 'First name', autoComplete: 'given-name' },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name' },
  { name: 'email', label: 'Email address', autoComplete: 'email', type: 'email', wide: true },
  { name: 'address', label: 'Street address', autoComplete: 'street-address', wide: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'state', label: 'State or region', autoComplete: 'address-level1' },
  { name: 'postalCode', label: 'Postal code', autoComplete: 'postal-code', optional: true },
  { name: 'phone', label: 'Phone number', autoComplete: 'tel', type: 'tel' },
];

const buttonClass = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-400 px-4 py-2 font-semibold text-gray-900';

export default function CheckOut({ cartItems, onOrderPlaced }) {
  const [order, setOrder] = useState(null);
  const confirmationHeading = useRef(null);
  const { subtotal, deliveryFee, total } = cartTotals(cartItems);

  useEffect(() => {
    if (order) confirmationHeading.current?.focus();
  }, [order]);

  function handleSubmit(event) {
    event.preventDefault();
    if (order || !cartItems.length) return;

    setOrder({
      reference: crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0').toUpperCase(),
      items: cartItems.map(item => ({ name: item.name, quantity: item.quantity, total: lineTotal(item) })),
      total,
    });
    onOrderPlaced();
  }

  if (order) {
    return (
      <main className="w-[90%] max-w-xl mx-auto my-32">
        <h1 ref={confirmationHeading} tabIndex={-1} className="text-2xl font-bold mb-3">Demo order confirmed</h1>
        <p className="text-gray-700">Order reference <strong>{order.reference}</strong></p>
        <ul className="divide-y my-4">
          {order.items.map(item => (
            <li key={item.name} className="flex justify-between gap-3 py-2">
              <span>{item.name} × {item.quantity}</span>
              <span>{formatPrice(item.total)}</span>
            </li>
          ))}
        </ul>
        <p className="font-semibold mb-3">Order total {formatPrice(order.total)}</p>
        <p className="text-gray-700 mb-5">This was a demo. No payment was collected or delivery scheduled.</p>
        <Link to="/" className={buttonClass}>Back to the menu</Link>
      </main>
    );
  }

  if (!cartItems.length) {
    return (
      <main className="w-[90%] max-w-7xl mx-auto mt-28 mb-16 sm:mt-36">
        <h1 className="text-2xl font-bold mb-3">Your cart is empty</h1>
        <Link to="/" className={buttonClass}>Browse the menu</Link>
      </main>
    );
  }

  return (
    <main className="w-[90%] max-w-7xl mx-auto mt-28 mb-16 sm:mt-36">
      <h1 className="text-2xl font-bold mb-2">Checkout</h1>
      <p className="text-gray-700 mb-6">Use sample delivery details for this demo. No payment is required.</p>
      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <section aria-labelledby="delivery-title" className="min-w-0 rounded-lg border border-gray-200 p-4 sm:p-6">
          <h2 id="delivery-title" className="text-xl font-bold mb-4">Delivery information</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map(({ name, label, autoComplete, type = 'text', wide, optional }) => (
              <label key={name} className={`grid gap-1 min-w-0 ${wide ? 'sm:col-span-2' : ''}`}>
                <span>{label}{optional && ' (optional)'}</span>
                <input
                  name={name}
                  type={type}
                  autoComplete={autoComplete}
                  required={!optional}
                  pattern={type === 'text' && !optional ? '.*\\S.*' : type === 'tel' ? '(?:[+ .\\(\\)\\-]*[0-9]){7,15}[+ .\\(\\)\\-]*' : undefined}
                  title={type === 'tel' ? 'Enter a phone number with 7 to 15 digits.' : undefined}
                  maxLength={type === 'tel' ? 30 : 180}
                  className="border border-gray-300 p-3 rounded w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-600"
                />
              </label>
            ))}
          </div>
        </section>

        <section aria-labelledby="summary-title" className="min-w-0 rounded-lg border border-gray-200 bg-gray-50 p-4 sm:p-6">
          <h2 id="summary-title" className="text-xl font-bold mb-4">Order summary</h2>
          <ul className="divide-y mb-4 text-gray-700">
            {cartItems.map(item => (
              <li key={item.name} className="flex justify-between gap-3 py-2">
                <span>{item.name} × {item.quantity}</span>
                <span>{formatPrice(lineTotal(item))}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 text-gray-700 mb-4">
            <div className="flex justify-between gap-3 border-b pb-2"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between gap-3"><dt>Delivery fee</dt><dd>{formatPrice(deliveryFee)}</dd></div>
            <div className="flex justify-between gap-3 font-semibold"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          <button type="submit" className={`${buttonClass} w-full`}>Place demo order</button>
        </section>
      </form>
    </main>
  );
}
