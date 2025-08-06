import React from 'react';
import { Plus } from 'lucide-react';
import { useDatabase } from '../contexts/DatabaseContext';
import { MenuItem } from '../lib/supabase';

interface FeaturedMealsProps {
  onAddToCart: (meal: MenuItem) => void;
}

export default function FeaturedMeals({ onAddToCart }: FeaturedMealsProps) {
  const { menuItems, loading } = useDatabase();
  
  // Get first 4 menu items as featured meals
  const featuredMeals = menuItems.slice(0, 4);

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading featured meals...</p>
        </div>
      </section>
    );
  }

  if (featuredMeals.length === 0) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-600 mb-4">No Featured Meals Available</h2>
          <p className="text-gray-500">Check back later for our featured dishes!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Meals
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our most popular dishes, made fresh daily with quality ingredients
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredMeals.map((meal) => (
            <div key={meal.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="aspect-w-1 aspect-h-1">
                <img
                  src={meal.image_url || 'https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=compress&cs=tinysrgb&w=600'}
                  alt={meal.name}
                  className="w-full h-48 object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {meal.name}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm">
                  {meal.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-600">
                    R{meal.price}
                  </span>
                  
                  <button
                    onClick={() => onAddToCart(meal)}
                    className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}