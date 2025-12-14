import React, { useContext, useState } from 'react';
import { CartContext } from '../contexts/CartContext';
import CartItem from '../components/CartItem';

const Checkout = () => {
  const { cart, total } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState('bank');

  const methods = [
    { id: 'bank', label: 'Bank Transfer' },
    { id: 'paypal', label: 'PayPal' },
    { id: 'cod', label: 'Payment After Delivery' },
  ];

  return (
    <div className='container mx-auto px-4 pb-20 pt-25'>
      <h1 className='text-xl font-[550] mb-6'>Checkout</h1>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        <div className='lg:col-span-2'>
          <div className='border border-gray-300 rounded-md'>
            {cart.length === 0 ? (
              <div className='p-6 text-gray-500'>Your cart is empty.</div>
            ) : (
              <div className='divide-y'>
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className='lg:col-span-1'>
          <div className='border border-gray-300 rounded-md p-6 space-y-4'>
            <div className='flex items-center justify-between'>
              <span className='text-sm font-medium uppercase'>Total</span>
              <span className='text-lg font-semibold'>${total.toFixed(2)}</span>
            </div>

            <div className='pt-2'>
              <h2 className='text-sm font-semibold mb-2'>Payment Method</h2>
              <div className='grid grid-cols-1 gap-3'>
                {methods.map((m) => {
                  const selected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type='button'
                      onClick={() => setPaymentMethod(m.id)}
                      className={
                        `flex items-center justify-between w-full rounded-md border p-3 text-left ` +
                        (selected ? 'border-[#2B7FFF] ring-2 ring-[#2B7FFF22] bg-[#2B7FFF08]' : 'border-gray-300 bg-white')
                      }
                    >
                      <span>{m.label}</span>
                      <span
                        className={
                          'ml-3 inline-block h-5 w-5 rounded-full border ' +
                          (selected ? 'border-[#2B7FFF] bg-[#2B7FFF]' : 'border-gray-300 bg-white')
                        }
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <button className='w-full bg-[#2B7FFF] text-white py-3 rounded-md font-medium'>
              Confirm & Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
