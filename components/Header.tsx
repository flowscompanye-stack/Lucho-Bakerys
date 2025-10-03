import React from 'react';
import { CartIcon } from './icons';

interface HeaderProps {
    cartItemCount: number;
    setCurrentView: (view: 'products' | 'cart' | 'checkout') => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemCount, setCurrentView }) => {
    
    return (
        <header className="bg-amber-50 shadow-md sticky top-0 z-20">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div 
                    className="text-3xl font-bold text-yellow-900 cursor-pointer"
                    onClick={() => setCurrentView('products')}
                >
                    Lucho's Bakery
                </div>
                <nav className="flex items-center space-x-6">
                    <button onClick={() => setCurrentView('cart')} className="relative text-yellow-900 hover:text-yellow-700 transition-colors">
                        <CartIcon className="h-8 w-8" />
                        {cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {cartItemCount}
                            </span>
                        )}
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;