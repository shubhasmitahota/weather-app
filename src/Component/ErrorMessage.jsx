import React from 'react';

const ErrorMessage = ({ message }) => (
  <div className="bg-red-500/20 backdrop-blur-xl border border-red-500/30 rounded-2xl p-6 text-center">
    <div className="text-red-100 text-lg">{message}</div>
  </div>
);

export default ErrorMessage;