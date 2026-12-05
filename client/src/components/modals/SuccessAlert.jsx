import { useEffect } from "react";

export default function SuccessAlert({ message, show, onClose, duration }) {
  useEffect(() => {
    if (!show) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className="fixed top-2 w-80 right-auto lg:right-[40%] bg-green-600/80 text-white px-6 py-3 rounded-sm shadow-lg z-50 text-center">
      {message}
    </div>
  );
}
