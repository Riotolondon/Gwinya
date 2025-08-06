import React, { useState, useEffect } from 'react';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { useDatabase } from '../contexts/DatabaseContext';
import { MenuItem } from '../lib/supabase';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function Menu({ onAddToCart }: MenuProps) {
  const { menuItems, loading, error } = useDatabase();
  const [expandedSections, setExpandedSections] = useState<string[]>(['Main Meals']);

  // Use menu items from database
  const categories = [...new Set(menuItems.map(item => item.category))];

  const toggleSection = (category: string) => {
    setExpandedSections(prev => 
      prev.includes(category) 
        ? prev.filter(section => section !== category)
        : [...prev, category]
    );
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'Main Meals': return '🍽️';
      case 'Traditional': return '🥘';
      case 'Snacks & Sides': return '🍟';
      case 'Drinks': return '🥤';
      default: return '🍴';
    }
  };

  const getCategoryDescription = (category: string) => {
    switch (category) {
      case 'Main Meals': return 'Hearty meals to satisfy your hunger';
      case 'Traditional': return 'Authentic South African favorites';
      case 'Snacks & Sides': return 'Perfect additions to your meal';
      case 'Drinks': return 'Refreshing beverages to complete your order';
      default: return '';
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-br from-stone-50 to-amber-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading menu...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-gradient-to-br from-stone-50 to-amber-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Menu</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-amber-700 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-stone-50 to-amber-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fresh, delicious meals at great prices. Click on each section to explore our offerings.
          </p>
        </div>

        <div className="space-y-4">
          {categories.map((category) => {
            const isExpanded = expandedSections.includes(category);
            const categoryItems = menuItems.filter(item => item.category === category);
            
            return (
              <div key={category} className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
                <button
                  onClick={() => toggleSection(category)}
                  className="w-full px-6 py-6 flex items-center justify-between bg-white hover:bg-stone-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{getCategoryEmoji(category)}</span>
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                      <p className="text-sm text-gray-600 mt-1">{getCategoryDescription(category)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {categoryItems.length} items
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>
                
                {isExpanded && (
                  <div className="px-6 pb-6 bg-stone-50 border-t border-stone-100">
                    <div className="grid gap-3 mt-4">
                      {categoryItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="text-lg font-semibold text-gray-900">
                                  {item.name}
                                </h4>
                                <span className="text-xl font-bold text-amber-700 ml-4">
                                  R{item.price}
                                </span>
                              </div>
                              
                              {item.description && (
                                <p className="text-gray-600 text-sm mb-3">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex justify-end">
                            <button
                              onClick={() => onAddToCart(item)}
                              className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg transform hover:scale-105"
                            >
                              <Plus className="w-4 h-4" />
                              Add to Order
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Need help choosing?
            </h3>
            <p className="text-gray-600 mb-4">
              Our friendly team is here to help you find the perfect meal
            </p>
            <a
              href="https://wa.me/27123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}