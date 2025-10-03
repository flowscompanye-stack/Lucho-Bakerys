import React, { useState, useMemo } from 'react';
import { DeliverySchedule, DayOfWeek, CartItem } from '../types';

interface CheckoutViewProps {
  deliverySchedule: DeliverySchedule;
  cartItems: CartItem[];
  clearCart: () => void;
  setCurrentView: (view: 'products' | 'cart' | 'checkout') => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ deliverySchedule, cartItems, clearCart, setCurrentView }) => {
  const [deliveryType, setDeliveryType] = useState<'retiro' | 'envio' | null>(null);
  const [address, setAddress] = useState('');
  function formatSlotAmPm(slot: string) {
    const [startRaw, endRaw] = slot.split(' - ');
    const [startHour, startMin] = startRaw.split(':').map(Number);
    const [endHour, endMin] = endRaw.split(':').map(Number);
    function toAmPm(h: number, m: number) {
      const period = h >= 12 ? 'pm' : 'am';
      const hour12 = h % 12 === 0 ? 12 : h % 12;
      return `${hour12}:${m.toString().padStart(2, '0')} ${period}`;
    }
    return `${toAmPm(startHour, startMin)} - ${toAmPm(endHour, endMin)}`;
  }
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Obtiene la hora actual y suma 6 horas
  const now = new Date();
  const minDeliveryTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);

  // Función para obtener la hora de inicio de un slot (ej: "10:00 - 11:00" => Date)
  function getSlotStartDate(day: DayOfWeek, slot: string): Date {
    // slot: "10:00 - 11:00"
    const [startHour, startMin] = slot.split(' - ')[0].split(':').map(Number);
    // Crear una fecha con el día seleccionado y la hora de inicio
    const slotDate = new Date(now);
    slotDate.setHours(startHour, startMin, 0, 0);
    // Si el día seleccionado es distinto al actual, ajustar el día
    const daysOfWeek = [
      'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
    ];
    const todayIndex = now.getDay();
    const selectedIndex = daysOfWeek.indexOf(day);
    let diff = selectedIndex - todayIndex;
    if (diff < 0) diff += 7;
    slotDate.setDate(now.getDate() + diff);
    return slotDate;
  }

  const availableDays = useMemo(() => {
    return (Object.keys(deliverySchedule) as DayOfWeek[]).filter(
      day => deliverySchedule[day].length > 0
    );
  }, [deliverySchedule]);

  const handlePlaceOrder = () => {
    if (!selectedDay || !selectedSlot || !deliveryType || (deliveryType === 'envio' && !address.trim())) {
      alert("Por favor, completa todos los campos para continuar.");
      return;
    }

    // Número de Lucho's Bakery (South Lake Tahoe, CA)
    const luchoPhoneNumber = '17865535702';

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderItemsText = cartItems
      .map(item => `- ${item.name} (x${item.quantity})`)
      .join('\n');

    let message = `¡Hola Lucho! Quiero hacer un pedido:\n\n*PRODUCTOS:*\n${orderItemsText}\n\n*TOTAL: $${total.toFixed(2)}*\n\n*DÍA DE ENTREGA:* ${selectedDay}\n*HORARIO:* ${formatSlotAmPm(selectedSlot)}`;
    if (deliveryType === 'retiro') {
      message += `\n*RETIRO EN LOCAL*\nDirección: 123 Main St, South Lake Tahoe, CA`;
    } else {
      message += `\n*ENVÍO A DOMICILIO*\nDirección: ${address}`;
    }
    message += '\n\n¡Muchas gracias!';

    const whatsappUrl = `https://wa.me/${luchoPhoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    alert('¡Gracias! Se abrió una nueva pestaña para que confirmes tu pedido por WhatsApp. Tu carrito ha sido vaciado.');
    clearCart();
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
                {deliverySchedule[selectedDay]
                  .filter(slot => {
                    const slotDate = getSlotStartDate(selectedDay, slot);
                    return slotDate >= minDeliveryTime;
                  })
                  .map(slot => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors ${selectedSlot === slot ? 'bg-yellow-800 text-white border-yellow-800' : 'bg-white text-yellow-800 border-yellow-800 hover:bg-amber-50'}`}
                    >
                      {formatSlotAmPm(slot)}
                    </button>
                  ))}
                {deliverySchedule[selectedDay].filter(slot => {
                  const slotDate = getSlotStartDate(selectedDay, slot);
                  return slotDate >= minDeliveryTime;
                }).length === 0 && (
                  <span className="text-stone-500">No hay horarios disponibles para hoy. Elige otro día.</span>
                )}
              </div>
              {/* Selección de tipo de entrega */}
              {selectedSlot && (
                <div className="mt-8">
                  <h4 className="text-lg font-semibold text-stone-800 mb-3">3. ¿Cómo querés recibir tu pedido?</h4>
                  <div className="flex gap-6 mb-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="deliveryType" value="retiro" checked={deliveryType === 'retiro'} onChange={() => setDeliveryType('retiro')} />
                      Retiro en Lucho's Bakery
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="deliveryType" value="envio" checked={deliveryType === 'envio'} onChange={() => setDeliveryType('envio')} />
                      Envío a domicilio
                    </label>
                  </div>
                  {deliveryType === 'retiro' && (
                    <div className="bg-amber-50 p-4 rounded-lg mb-4">
                      <strong>Dirección de Lucho's Bakery:</strong><br />
                      123 Main St, South Lake Tahoe, CA
                    </div>
                  )}
                  {deliveryType === 'envio' && (
                    <div className="mb-4">
                      <label className="block text-stone-700 mb-2">Dirección de entrega</label>
                      <input type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full border border-stone-300 rounded-md p-3" placeholder="Ingresa tu dirección completa" />
                    </div>
                  )}
                </div>
              )}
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