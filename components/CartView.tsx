
import React, { useState } from 'react';
import { CartItem } from '../types';
import { PlusIcon, MinusIcon, TrashIcon, CloseIcon } from './icons';

interface CartViewProps {
  cartItems: CartItem[];
  updateQuantity: (productId: string, newQuantity: number) => void;
  removeFromCart: (productId: string) => void;
  setCurrentView: (view: 'products' | 'cart' | 'checkout') => void;
}

const CartView: React.FC<CartViewProps> = ({ cartItems, updateQuantity, removeFromCart, setCurrentView }) => {
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleContinue = () => {
    setIsConfirmModalOpen(true);
  };

  const handleConfirmAndCheckout = () => {
    setIsConfirmModalOpen(false);
    setCurrentView('checkout');
  };

  return (
    <>
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold text-center text-yellow-900 mb-10">Tu Carrito de Compras</h2>
        {cartItems.length === 0 ? (
          <div className="text-center bg-white p-10 rounded-lg shadow-md">
              <p className="text-stone-600 text-xl">Tu carrito está vacío.</p>
              <button
                  onClick={() => setCurrentView('products')}
                  className="mt-6 px-6 py-3 bg-yellow-800 text-white font-semibold rounded-lg hover:bg-yellow-900 transition-colors shadow"
              >
                  Volver a la tienda
              </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center justify-between border-b border-stone-200 py-4 last:border-b-0">
                  <div className="flex items-center space-x-4">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                    <div>
                      <h3 className="text-lg font-bold text-yellow-900">{item.name}</h3>
                      <p className="text-stone-500">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-stone-300 rounded-md">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-stone-600 hover:bg-stone-100 disabled:opacity-50" disabled={item.quantity <= 1}>
                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="px-4 font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-stone-600 hover:bg-stone-100">
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-500 hover:text-red-700">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md h-fit">
              <h3 className="text-2xl font-bold text-yellow-900 border-b pb-4 mb-4">Resumen del Pedido</h3>
              <div className="flex justify-between mb-2 text-stone-700">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-6 text-stone-700">
                <span>Delivery</span>
                <span>Gratis</span>
              </div>
              <div className="flex justify-between font-bold text-xl text-yellow-900 border-t pt-4">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <button
                onClick={handleContinue}
                className="mt-8 w-full py-3 bg-yellow-800 text-white font-semibold rounded-lg hover:bg-yellow-900 transition-colors shadow text-lg"
              >
                Continuar
              </button>
            </div>
          </div>
        )}
      </div>

      {isConfirmModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-30" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-lg relative m-4 animate-fade-in-up">
                <button 
                    onClick={() => setIsConfirmModalOpen(false)} 
                    className="absolute top-4 right-4 text-stone-500 hover:text-stone-800 transition-colors"
                    aria-label="Cerrar"
                >
                    <CloseIcon className="w-6 h-6" />
                </button>
                <h3 id="modal-title" className="text-3xl font-bold text-yellow-900 mb-6 text-center">Confirmar Pedido</h3>
                
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2">
                    {cartItems.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-stone-700 border-b pb-2">
                            <span className="font-semibold">{item.name} <span className="text-sm font-normal text-stone-500">x{item.quantity}</span></span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <div className="border-t pt-4">
                    <div className="flex justify-between font-bold text-xl text-yellow-900">
                        <span>Total</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                </div>

                <div className="flex justify-end mt-8 space-x-4">
                    <button 
                        onClick={() => setIsConfirmModalOpen(false)}
                        className="px-6 py-2 bg-stone-200 text-stone-800 font-semibold rounded-lg hover:bg-stone-300 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleConfirmAndCheckout}
                        className="px-6 py-2 bg-yellow-800 text-white font-semibold rounded-lg hover:bg-yellow-900 transition-colors shadow"
                    >
                        Confirmar y Continuar
                    </button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default CartView;