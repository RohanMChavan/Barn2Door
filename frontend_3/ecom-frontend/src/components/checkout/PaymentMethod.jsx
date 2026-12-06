import React, { useState } from "react";
import { FaCreditCard } from "react-icons/fa";

const PaymentMethod = () => {
  const [selectedMethod, setSelectedMethod] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const paymentMethods = [
    { id: "card", name: "Credit/Debit Card", icon: "💳" },
    { id: "paypal", name: "PayPal", icon: "🅿️" },
    { id: "upi", name: "UPI", icon: "📱" },
    { id: "netbanking", name: "Net Banking", icon: "🏦" },
    { id: "cod", name: "Cash on Delivery", icon: "💵" }
  ];

  const handleMethodSelect = (methodId) => {
    setSelectedMethod(methodId);
  };

  return (
    <div className="pt-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-slate-800 text-center font-bold text-2xl mb-6">
          Select Payment Method
        </h1>

        {isLoading ? (
          <div className="space-y-4">
            <div className="h-16 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="h-16 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="h-16 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                onClick={() => handleMethodSelect(method.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  selectedMethod === method.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{method.icon}</span>
                    <span className="text-lg font-medium text-slate-800">
                      {method.name}
                    </span>
                  </div>
                  <div className="flex items-center">
                    {selectedMethod === method.id && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedMethod && (
          <div className="mt-6 text-center">
            <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all">
              Continue with {paymentMethods.find(m => m.id === selectedMethod)?.name}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethod;
