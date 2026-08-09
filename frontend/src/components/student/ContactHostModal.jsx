import { useEffect, useState } from "react";
import { getBookingContactInfo } from "@/services/propertyService";
import { FaTimes, FaEnvelope, FaPhone, FaUser } from "react-icons/fa";

function ContactHostModal({ isOpen, onClose, booking }) {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && booking) {
      const loadContact = async () => {
        try {
          setLoading(true);
          setError("");
          const data = await getBookingContactInfo(booking.id);
          setContact(data);
        } catch (err) {
          console.error(err);
          setError("Failed to retrieve host details. Please check permissions.");
        } finally {
          setLoading(false);
        }
      };
      loadContact();
    }
  }, [isOpen, booking]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-150 px-6 py-4.5 bg-gray-50/50">
          <h3 className="font-extrabold text-gray-905 text-base">Host Contact Information</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg cursor-pointer animate-in fade-in"
          >
            <FaTimes className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading ? (
            <div className="space-y-4 animate-pulse py-4">
              <div className="h-6 bg-gray-200 rounded-md w-2/3"></div>
              <div className="h-4 bg-gray-200 rounded-md w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded-md w-3/4"></div>
            </div>
          ) : error ? (
            <div className="text-center py-6 space-y-3">
              <p className="text-sm font-semibold text-rose-650">{error}</p>
              <button
                onClick={onClose}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border border-gray-200"
              >
                Close Window
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-xs text-gray-500 leading-relaxed bg-indigo-50 border border-indigo-100 rounded-2xl p-3.5 text-indigo-900 font-medium">
                Your booking application was approved by the host. Please use the contact details below to finalize arrangements.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-755">
                  <div className="p-3 bg-gray-100 rounded-xl text-gray-500">
                    <FaUser />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-450 font-bold uppercase tracking-wider">Host Name</p>
                    <p className="font-bold text-gray-900 mt-0.5">{contact.owner_name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-755">
                  <div className="p-3 bg-gray-100 rounded-xl text-gray-500">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-455 font-bold uppercase tracking-wider">Email Address</p>
                    <p className="font-bold text-gray-900 mt-0.5">{contact.owner_email}</p>
                  </div>
                </div>

                {contact.owner_phone && (
                  <div className="flex items-center gap-3 text-sm text-gray-755">
                    <div className="p-3 bg-gray-100 rounded-xl text-gray-500">
                      <FaPhone />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-455 font-bold uppercase tracking-wider">Phone Number</p>
                      <p className="font-bold text-gray-905 mt-0.5">{contact.owner_phone}</p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={onClose}
                className="w-full bg-gray-900 hover:bg-black text-white py-3 rounded-2xl text-xs font-bold transition-all shadow-sm cursor-pointer mt-4"
              >
                Close details
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactHostModal;
