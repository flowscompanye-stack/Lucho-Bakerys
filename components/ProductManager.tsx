
import React, { useState } from 'react';
import { Product } from '../types';
import ProductFormModal from './ProductFormModal';
import { EditIcon, TrashIcon } from './icons';

interface ProductManagerProps {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
}

const ProductManager: React.FC<ProductManagerProps> = ({ products, addProduct, updateProduct, deleteProduct }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  const handleAddNew = () => {
    setProductToEdit(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  const handleSave = (product: Product) => {
    if (productToEdit) {
      updateProduct(product);
    } else {
      addProduct(product);
    }
    setIsModalOpen(false);
    setProductToEdit(null);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-3xl font-bold text-yellow-900">Gestionar Productos</h3>
        <button onClick={handleAddNew} className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow">
          Agregar Producto
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-amber-50">
            <tr>
              <th className="py-3 px-6 text-left text-sm font-medium text-yellow-900 uppercase tracking-wider">Imagen</th>
              <th className="py-3 px-6 text-left text-sm font-medium text-yellow-900 uppercase tracking-wider">Nombre</th>
              <th className="py-3 px-6 text-left text-sm font-medium text-yellow-900 uppercase tracking-wider">Precio</th>
              <th className="py-3 px-6 text-right text-sm font-medium text-yellow-900 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-stone-700">
            {products.map(product => (
              <tr key={product.id} className="border-b border-stone-200 hover:bg-stone-50">
                <td className="py-4 px-6">
                  <img src={product.imageUrl} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                </td>
                <td className="py-4 px-6 font-medium">{product.name}</td>
                <td className="py-4 px-6">${product.price.toFixed(2)}</td>
                <td className="py-4 px-6 text-right">
                  <button onClick={() => handleEdit(product)} className="text-blue-600 hover:text-blue-800 mr-4">
                    <EditIcon className="w-5 h-5" />
                  </button>
                  <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:text-red-800">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        productToEdit={productToEdit}
      />
    </div>
  );
};

export default ProductManager;
