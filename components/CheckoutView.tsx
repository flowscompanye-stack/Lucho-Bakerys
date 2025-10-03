import React, { useState, useMemo } from 'react';
import { DeliverySchedule, DayOfWeek, CartItem } from '../types';

interface CheckoutViewProps {
  deliverySchedule: DeliverySchedule;
  cartItems: CartItem[];
  clearCart: () => void;
  setCurrentView: (view: 'products' | 'cart' | 'checkout') => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ deliverySchedule, cartItems, clearCart, setCurrentView }) => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const availableDays = useMemo(() => {
    return (Object.keys(deliverySchedule) as DayOfWeek[]).filter(
      day => deliverySchedule[day].length > 0
    );
  }, [deliverySchedule]);

  const handlePlaceOrder = () => {
    if (!selectedDay || !selectedSlot) {
      alert("Por favor, selecciona un día y un horario para el delivery.");
      return;
    }

    // Número de Lucho Bakerys (código de país + número, sin +, espacios o guiones)
    const luchoPhoneNumber = '17865535702'; 

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const orderItemsText = cartItems
      .map(item => `- ${item.name} (x${item.quantity})`)
      .join('\n');

    const message = `¡Hola Lucho! Quiero hacer un pedido:\n\n*PRODUCTOS:*\n${orderItemsText}\n\n*TOTAL: $${total.toFixed(2)}*\n\n*DÍA DE ENTREGA:* ${selectedDay}\n*HORARIO:* ${selectedSlot}\n\n¡Muchas gracias!`;

    const whatsappUrl = `https://wa.me/${luchoPhoneNumber}?text=${encodeURIComponent(message)}`;

    // 1. Abrir WhatsApp en una nueva pestaña para no perder la página actual.
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    // 2. Mostrar un mensaje de éxito al usuario.
    alert('¡Gracias! Se abrió una nueva pestaña para que confirmes tu pedido por WhatsApp. Tu carrito ha sido vaciado.');

    // 3. Limpiar el carrito.
    clearCart();

    // 4. Regresar a la página de productos.
    setCurrentView('products');
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-center text-yellow-900 mb-10">Finalizar Compra</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-yellow-900 mb-6">Selecciona el Horario de Delivery</h3>
          
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-stone-800 mb-3">1. Elige un día</h4>
            <div className="flex flex-wrap gap-3">
              {availableDays.map(day => (
                <button
                  key={day}
                  onClick={() => {
                    setSelectedDay(day);
                    setSelectedSlot(null);
                  }}
                  className={`px-4 py-2 rounded-lg border-2 transition-colors ${selectedDay === day ? 'bg-yellow-800 text-white border-yellow-800' : 'bg-white text-yellow-800 border-yellow-800 hover:bg-amber-50'}`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {selectedDay && (
            <div>
              <h4 className="text-lg font-semibold text-stone-800 mb-3">2. Elige un horario</h4>
              <div className="flex flex-wrap gap-3">
                {deliverySchedule[selectedDay].map(slot => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${selectedSlot === slot ? 'bg-yellow-800 text-white border-yellow-800' : 'bg-white text-yellow-800 border-yellow-800 hover:bg-amber-50'}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md h-fit">
            <h3 className="text-2xl font-bold text-yellow-900 border-b pb-4 mb-4">Resumen Final</h3>
            <div className="space-y-2 mb-4">
                {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between text-stone-600">
                        <span>{item.name} x{item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                ))}
            </div>
            <div className="flex justify-between font-bold text-xl text-yellow-900 border-t pt-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={!selectedDay || !selectedSlot}
              className="mt-8 w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow text-lg disabled:bg-stone-400 disabled:cursor-not-allowed"
            >
              Confirmar y Enviar por WhatsApp
            </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutView;