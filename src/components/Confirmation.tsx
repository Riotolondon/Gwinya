import React from 'react';
import { CheckCircle, Clock, Phone } from 'lucide-react';

interface ConfirmationProps {
  orderData: any;
  onNewOrder: () => void;
}

export default function Confirmation({ orderData, onNewOrder }: ConfirmationProps) {
  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h2>
          <p className="text-xl text-gray-600">
            Thanks {orderData.customerName}! We're preparing your delicious meal.
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
              <div className="space-y-3">
                {orderData.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="font-semibold">R{item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-amber-700">R{orderData.totalAmount}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Pickup Information</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-700" />
                  <span>Pickup Time: {formatTime(orderData.pickupTime)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-amber-700" />
                  <span>Contact: {orderData.customerPhone}</span>
                </div>
                <div>
                  <span className="font-medium">Payment:</span>{' '}
                  {orderData.paymentMethod === 'pay-on-collection' 
                    ? 'Pay when collecting' 
                    : 'Online payment'
                  }
                </div>
                {orderData.specialRequests && (
                  <div>
                    <span className="font-medium">Special Requests:</span>{' '}
                    {orderData.specialRequests}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-amber-800 mb-2">Important Notes:</h3>
          <ul className="text-amber-700 space-y-1">
            <li>• Please arrive at your selected pickup time</li>
            <li>• We'll have your order ready and waiting</li>
            <li>• Call us if you need to change your pickup time</li>
            {orderData.paymentMethod === 'online-payment' && (
              <li>• Online payment link will be sent to your phone shortly</li>
            )}
          </ul>
        </div>

        <div className="text-center space-y-4">
          <div className="text-gray-600">
            <p className="mb-2">Questions about your order?</p>
            <a
              href="https://wa.me/27123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold"
            >
              <Phone className="w-4 h-4" />
              WhatsApp us: 012 345 6789
            </a>
          </div>

          <button
            onClick={onNewOrder}
            className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Place Another Order
          </button>
        </div>
      </div>
    </section>
  );
}