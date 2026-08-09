import { useEffect } from "react";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

function Toast({ message, type = "success", onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed bottom-5 right-5 z-55 flex items-center gap-2.5 rounded-2xl border px-5 py-4 shadow-xl animate-in slide-in-from-bottom-5 duration-300 bg-white border-gray-150">
      {type === "success" ? (
        <FaCheckCircle className="text-emerald-500 h-5 w-5" />
      ) : (
        <FaExclamationCircle className="text-rose-500 h-5 w-5" />
      )}
      <span className="text-sm font-semibold text-gray-805">{message}</span>
    </div>
  );
}

export default Toast;
