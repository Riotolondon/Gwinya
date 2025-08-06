import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartOrder: () => void;
}

export default function Hero({ onStartOrder }: HeroProps) {
  return (
    <section className="bg-gradient-to-br from-stone-50 to-amber-50 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
          Fresh Food, 
          <span className="text-amber-700 block">Made Daily</span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
          Delicious, affordable meals prepared fresh every day. 
          Pre-order now and skip the wait!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onStartOrder}
            className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-4 rounded-lg text-xl font-semibold transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            Start Your Order
            <ArrowRight className="w-6 h-6" />
          </button>
          
          <a
            href="https://wa.me/27123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-xl font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            WhatsApp Us
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-700 mb-2">🍗</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Fresh Daily</h3>
            <p className="text-gray-600">All meals prepared fresh every morning</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-700 mb-2">⚡</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Pickup</h3>
            <p className="text-gray-600">Pre-order and collect when convenient</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-700 mb-2">💰</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Great Value</h3>
            <p className="text-gray-600">Quality food at affordable prices</p>
          </div>
        </div>
      </div>
    </section>
  );
}