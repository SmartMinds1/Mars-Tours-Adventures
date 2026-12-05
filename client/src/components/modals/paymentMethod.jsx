import React from "react";

const PaymentMethod= ({ isOpen, onClose, onSelect }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-xl p-6 shadow-lg">
        
        <h2 className="text-xl font-bold mb-4 text-center">
          Choose Payment Method
        </h2>

        <div className="flex flex-col gap-4">
          {/* PayPal Option */}
          <button
            onClick={() => onSelect("paypal")}
            className="w-full py-3 border rounded-lg hover:bg-gray-100 transition"
          >
            Pay with PayPal
          </button>

          {/* Paystack / Card Option */}
          <button
            onClick={() => onSelect("paystack")}
            className="w-full py-3 border rounded-lg hover:bg-gray-100 transition"
          >
            Pay with Card (Paystack)
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full text-sm text-gray-500 hover:text-black"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default PaymentMethod;