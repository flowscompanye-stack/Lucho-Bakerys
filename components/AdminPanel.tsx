import React from 'react';
import { Product, DeliverySchedule } from '../types';
import ProductManager from './ProductManager';
import ScheduleManager from './ScheduleManager';

interface AdminPanelProps {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  deliverySchedule: DeliverySchedule;
  updateSchedule: (newSchedule: DeliverySchedule) => void;
  onExit: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = (props) => {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-4xl font-bold text-yellow-900">Panel de Administración</h2>
        <button
          onClick={props.onExit}
          className="px-5 py-2 bg-stone-600 text-white font-semibold rounded-lg hover:bg-stone-700 transition-colors shadow"
        >
          Ver Sitio
        </button>
      </div>
      <ProductManager 
        products={props.products}
        addProduct={props.addProduct}
        updateProduct={props.updateProduct}
        deleteProduct={props.deleteProduct}
      />
      <ScheduleManager 
        schedule={props.deliverySchedule}
        updateSchedule={props.updateSchedule}
      />
    </div>
  );
};

export default AdminPanel;