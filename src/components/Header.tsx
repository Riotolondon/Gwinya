import React from 'react';
import { Menu, Phone } from 'lucide-react';

interface HeaderProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  cartCount: number;
}

export default function Header({ currentSection, onNavigate, cartCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'order', label: 'Order' },
    { id: 'admin', label: 'Admin' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center py-4">
          <div 
            className="text-2xl font-bold text-gray-900 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            Winterton Walk
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-lg font-medium transition-colors ${
                  currentSection === item.id
                    ? 'text-amber-700 border-b-2 border-amber-700'
                    : 'text-gray-700 hover:text-amber-700'
                }`}
              >
                {item.label}
                {item.id === 'order' && cartCount > 0 && (
                  <span className="ml-2 bg-amber-700 text-white text-xs rounded-full px-2 py-1">
                    {cartCount}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 px-4 text-lg font-medium transition-colors ${
                  currentSection === item.id
                    ? 'text-amber-700 bg-amber-50'
                    : 'text-gray-700 hover:text-amber-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
                {item.id === 'order' && cartCount > 0 && (
                  <span className="ml-2 bg-amber-700 text-white text-xs rounded-full px-2 py-1">
                    {cartCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}