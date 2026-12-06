import React from "react";
import { FaShoppingBag, FaTruck, FaTag } from "react-icons/fa";

const OrderSummary = () => {
  // Mock data - in real app this would come from props or context
  const cartItems = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 99.99,
      quantity: 1,
      image: "🎧"
    },
    {
      id: 2,
      name: "Smart Watch Series 5",
      price: 299.99,
      quantity: 1,
      image: "⌚"
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 10.00;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  return (
    <div className="pt-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-slate-800 text-center font-bold text-2xl mb-6">
          Order Summary
        </h1>

        <div className="bg-white rounded-lg shadow-sm border">
          {/* Cart Items */}
          <div className="p-6 border-b">
            <div className="flex items-center mb-4">
              <FaShoppingBag className="text-blue-600 mr-2" />
              <h2 className="text-lg font-semibold text-slate-800">Items ({cartItems.length})</h2>
            </div>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{item.image}</span>
                    <div>
                      <h3 className="font-medium text-slate-800">{item.name}</h3>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-slate-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Order Total */}
          <div className="p-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <div className="flex items-center text-slate-600">
                <FaTruck className="mr-1" size={14} />
                <span>Shipping</span>
              </div>
              <span className="font-medium">${shipping.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <div className="flex items-center text-slate-600">
                <FaTag className="mr-1" size={14} />
                <span>Tax</span>
              </div>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>

            <div className="border-t pt-3 mt-4">
              <div className="flex justify-between text-lg font-bold text-slate-800">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-6 border-t bg-gray-50">
            <div className="flex space-x-3">
              <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-all">
                Edit Cart
              </button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all">
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
