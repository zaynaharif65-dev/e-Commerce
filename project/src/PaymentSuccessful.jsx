import React from "react";

const PaymentSuccessful = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          Payment Successful 🎉
        </h1>

        <p className="mt-4 text-gray-600">
          Thank you for your order!
        </p>
        <button
          onClick={() => window.location.href = "/myorders"}
          className="mt-6 px-6 py-3 bg-black text-white rounded-lg"
        >
          View My Orders
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccessful;