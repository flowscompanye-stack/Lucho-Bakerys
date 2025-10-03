
import React, { useState } from 'react';
import { DeliverySchedule, DayOfWeek } from '../types';

interface ScheduleManagerProps {
  schedule: DeliverySchedule;
  updateSchedule: (newSchedule: DeliverySchedule) => void;
}

const timeSlots = [
  "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00", "12:00 - 13:00",
  "14:00 - 15:00", "15:00 - 16:00", "16:00 - 17:00", "17:00 - 18:00",
];

const ScheduleManager: React.FC<ScheduleManagerProps> = ({ schedule, updateSchedule }) => {
  const [currentSchedule, setCurrentSchedule] = useState<DeliverySchedule>(schedule);

  const handleSlotToggle = (day: DayOfWeek, slot: string) => {
    const daySlots = currentSchedule[day] || [];
    const newSlots = daySlots.includes(slot)
      ? daySlots.filter(s => s !== slot)
      : [...daySlots, slot];
    
    setCurrentSchedule(prev => ({
      ...prev,
      [day]: newSlots.sort()
    }));
  };

  const handleSaveChanges = () => {
    updateSchedule(currentSchedule);
    alert("Horarios guardados con éxito!");
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg mt-12">
      <h3 className="text-3xl font-bold text-yellow-900 mb-6">Gestionar Horarios de Delivery</h3>
      <div className="space-y-6">
        {Object.values(DayOfWeek).map(day => (
          <div key={day} className="border border-stone-200 p-4 rounded-md">
            <h4 className="text-xl font-semibold text-yellow-800 mb-4">{day}</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {timeSlots.map(slot => (
                <label key={slot} className="flex items-center space-x-2 cursor-pointer p-2 rounded-md hover:bg-amber-50">
                  <input
                    type="checkbox"
                    checked={currentSchedule[day]?.includes(slot) || false}
                    onChange={() => handleSlotToggle(day, slot)}
                    className="h-5 w-5 rounded text-yellow-800 focus:ring-yellow-700"
                  />
                  <span className="text-stone-700">{slot}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end mt-8">
        <button 
          onClick={handleSaveChanges}
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow"
        >
          Guardar Cambios
        </button>
      </div>
    </div>
  );
};

export default ScheduleManager;
