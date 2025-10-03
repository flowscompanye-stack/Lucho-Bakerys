import React, { useState, useEffect } from 'react';
import { Product, CartItem, DeliverySchedule, DayOfWeek } from './types';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import AdminPanel from './components/AdminPanel';
import LoginView from './components/LoginView';
import { CogIcon } from './components/icons';

// Initial Mock Data
const initialProducts: Product[] = [
  { id: '1', name: 'Medialunas Clásicas (x12)', description: 'Una docena de nuestras medialunas de manteca tradicionales, horneadas a la perfección. Ligeras, aireadas y con el glaseado justo.', price: 8.00, imageUrl: 'https://picsum.photos/id/22/400/300' },
  { id: '2', name: 'Medialunas con Dulce de Leche (x12)', description: 'La combinación perfecta. Una docena de medialunas de manteca rellenas con el más cremoso dulce de leche repostero.', price: 10.00, imageUrl: 'https://picsum.photos/id/30/400/300' },
  { id: '3', name: 'Caja Mixta (x12)', description: '¡Para los indecisos! Media docena de medialunas clásicas y media docena rellenas con dulce de leche en una sola caja.', price: 9.00, imageUrl: 'https://picsum.photos/id/43/400/300' },
];

const initialSchedule: DeliverySchedule = {
  [DayOfWeek.Lunes]: ["10:00 - 11:00", "15:00 - 16:00"],
  [DayOfWeek.Martes]: ["10:00 - 11:00", "15:00 - 16:00"],
  [DayOfWeek.Miércoles]: ["10:00 - 11:00", "15:00 - 16:00", "17:00 - 18:00"],
  [DayOfWeek.Jueves]: ["10:00 - 11:00", "15:00 - 16:00"],
  [DayOfWeek.Viernes]: ["10:00 - 11:00", "15:00 - 16:00", "17:00 - 18:00"],
  [DayOfWeek.Sábado]: ["09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00"],
  [DayOfWeek.Domingo]: [],
};

const App: React.FC = () => {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [deliverySchedule, setDeliverySchedule] = useState<DeliverySchedule>(initialSchedule);
    const [currentView, setCurrentView] = useState<'products' | 'cart' | 'checkout'>('products');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [route, setRoute] = useState(window.location.hash);

    useEffect(() => {
        const handleHashChange = () => {
            setRoute(window.location.hash);
        };
        window.addEventListener('hashchange', handleHashChange);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);

    // Cart Logic
    const addToCart = (product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const updateCartQuantity = (productId: string, newQuantity: number) => {
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const removeFromCart = (productId: string) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

    // Product Admin Logic
    const addProduct = (product: Product) => {
        setProducts(prev => [...prev, product]);
    };

    const updateProduct = (updatedProduct: Product) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    };

    const deleteProduct = (productId: string) => {
        if(window.confirm("¿Estás seguro de que quieres eliminar este producto?")) {
            setProducts(prev => prev.filter(p => p.id !== productId));
        }
    };
    
    // Schedule Admin Logic
    const updateSchedule = (newSchedule: DeliverySchedule) => {
        setDeliverySchedule(newSchedule);
    };

    const handleExitAdmin = () => {
        setIsAuthenticated(false);
        window.location.hash = '';
    };

    const navigate = (view: 'products' | 'cart' | 'checkout') => {
        setCurrentView(view);
    };

    const handleAdminClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.location.hash = 'admin';
    };

    const renderCustomerView = () => {
        switch (currentView) {
            case 'cart':
                return <CartView cartItems={cart} updateQuantity={updateCartQuantity} removeFromCart={removeFromCart} setCurrentView={navigate} />;
            case 'checkout':
                return <CheckoutView deliverySchedule={deliverySchedule} cartItems={cart} clearCart={clearCart} setCurrentView={navigate} />;
            case 'products':
            default:
                return (
                    <div className="container mx-auto px-6 py-12">
                        <h2 className="text-4xl font-bold text-center text-yellow-900 mb-10">Nuestros Productos</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                            ))}
                        </div>
                    </div>
                );
        }
    };

    const isShowingAdminRoute = route === '#admin';

    if (isShowingAdminRoute && !isAuthenticated) {
        return <LoginView onLoginSuccess={() => setIsAuthenticated(true)} />;
    }

    return (
        <div className="bg-orange-50 min-h-screen">
            {isShowingAdminRoute && isAuthenticated ? (
                <AdminPanel 
                    products={products}
                    addProduct={addProduct}
                    updateProduct={updateProduct}
                    deleteProduct={deleteProduct}
                    deliverySchedule={deliverySchedule}
                    updateSchedule={updateSchedule}
                    onExit={handleExitAdmin}
                />
            ) : (
                <>
                    <Header 
                        cartItemCount={cartItemCount}
                        setCurrentView={navigate}
                    />
                    <main>
                        {renderCustomerView()}
                    </main>
                    <footer className="bg-amber-50 mt-12 py-6 border-t border-amber-100">
                        <div className="container mx-auto text-center text-stone-600 relative px-6">
                            <p>&copy; {new Date().getFullYear()} Lucho's Bakery. Todos los derechos reservados.</p>
                            <a 
                                href="#admin" 
                                onClick={handleAdminClick}
                                aria-label="Admin Panel" 
                                className="absolute -bottom-2 right-4 text-stone-400 hover:text-yellow-900 transition-colors"
                            >
                                <CogIcon className="w-6 h-6" />
                            </a>
                        </div>
                    </footer>
                </>
            )}
        </div>
    );
};

export default App;