const BookingModal = ({ isOpen, setIsOpen, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      {/* Modal Box */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 animate-scaleIn">
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Confirm Booking
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-6">
          Are you sure you want to confirm this booking? This action cannot be
          undone.
        </p>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setIsOpen(false)}
            className="btn px-5 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-full bg-purple-500 text-white hover:bg-purple-600 transition"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
