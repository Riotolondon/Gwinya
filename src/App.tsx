import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedMeals from './components/FeaturedMeals';
import Menu from './components/Menu';
import OrderForm from './components/OrderForm';
import Confirmation from './components/Confirmation';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import { DatabaseProvider, useDatabase } from './contexts/DatabaseContext';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category?: string;
  description?: string;
}

function AppContent() {
  const { submitOrder, loading, error } = useDatabase();
  const [currentSection, setCurrentSection] = useState('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderData, setOrderData] = useState<any>(null);

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prev, { 
          id: item.id, 
          name: item.name, 
          price: item.price, 
          quantity: 1 
        }];
      }
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      removeItem(id);
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleSubmitOrder = async (data: any) => {
    try {
      const order = await submitOrder(data);
      setOrderData({ ...data, id: order.id, status: order.status });
      setCurrentSection('confirmation');
    } catch (err) {
      console.error('Failed to submit order:', err);
      alert('Failed to submit order. Please try again.');
    }
  };

  const handleNewOrder = () => {
    setCartItems([]);
    setOrderData(null);
    setCurrentSection('home');
  };

  const handleStartOrder = () => {
    setCurrentSection('menu');
  };

  const navigateToSection = (section: string) => {
    setCurrentSection(section);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return (
          <>
            <Hero onStartOrder={handleStartOrder} />
            <FeaturedMeals onAddToCart={addToCart} />
          </>
        );
      case 'menu':
        return <Menu onAddToCart={addToCart} />;
      case 'order':
        return (
          <OrderForm
            cartItems={cartItems}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onSubmitOrder={handleSubmitOrder}
          />
        );
      case 'confirmation':
        return (
          <Confirmation
            orderData={orderData}
            onNewOrder={handleNewOrder}
          />
        );
      case 'admin':
        return (
          <AdminDashboard
            onBack={() => setCurrentSection('home')}
          />
        );
      default:
        return (
          <>
            <Hero onStartOrder={handleStartOrder} />
            <FeaturedMeals onAddToCart={addToCart} />
          </>
        );
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Database Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-amber-700 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        currentSection={currentSection}
        onNavigate={navigateToSection}
        cartCount={cartCount}
      />
      
      <main>
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-700 mx-auto"></div>
              <p className="mt-2 text-gray-600">Processing...</p>
            </div>
          </div>
        )}
        {renderCurrentSection()}
      </main>
      
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <DatabaseProvider>
      <AppContent />
    </DatabaseProvider>
  );
}