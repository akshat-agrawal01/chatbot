import React from 'react';
import { X } from 'lucide-react';

const typeStyles = {
  success: 'bg-green-100 border-green-500 text-green-700',
  error: 'bg-red-100 border-red-500 text-red-700',
  info: 'bg-blue-100 border-blue-500 text-blue-700',
};

const Toast = ({ type = 'info', message, onClose }) => {
  return (
    <div className={`fixed top-5 right-5 z-50 flex items-start gap-3 px-4 py-3 rounded shadow-lg border-l-4 w-80 ${typeStyles[type]}`}>
      <div className="flex-1 text-sm">{message}</div>
      <button onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  );
};

export default Toast;
