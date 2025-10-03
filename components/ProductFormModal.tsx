
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { CloseIcon } from './icons';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
  productToEdit: Product | null;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [product, setProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
  });

  useEffect(() => {
    if (productToEdit) {
      setProduct(productToEdit);
    } else {
      setProduct({ name: '', description: '', price: 0, imageUrl: 'https://picsum.photos/400/300' });
    }
  }, [productToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...product,
      id: productToEdit?.id || new Date().toISOString(),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-30">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-lg relative m-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-stone-500 hover:text-stone-800">
          <CloseIcon className="w-6 h-6" />
        </button>
        <h2 className="text-3xl font-bold text-yellow-900 mb-6">{productToEdit ? 'Editar Producto' : 'Nuevo Producto'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700">Nombre</label>
            <input type="text" name="name" value={product.name} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700">Descripción</label>
            <textarea name="description" value={product.description} onChange={handleChange} rows={3} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700">Precio</label>
            <input type="number" name="price" value={product.price} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2" step="0.01" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700">URL de Imagen</label>
            <input type="text" name="imageUrl" value={product.imageUrl} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2" required />
          </div>
          <div className="flex justify-end pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 mr-2 bg-stone-200 text-stone-800 rounded-lg hover:bg-stone-300">Cancelar</button>
            <button type="submit" className="px-6 py-2 bg-yellow-800 text-white font-semibold rounded-lg hover:bg-yellow-900">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormModal;
