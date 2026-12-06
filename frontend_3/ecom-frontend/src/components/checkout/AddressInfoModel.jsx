import React from 'react';
import { Dialog, DialogPanel } from '@headlessui/react';
import { FaTimes } from "react-icons/fa";

export const AddressInfoModel = ({ open, setOpen, children }) => {
  return (
    <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
        <DialogPanel className="relative w-full max-w-md mx-auto transform overflow-hidden bg-white rounded-lg shadow-lg transition-all">
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            type="button"
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            <FaTimes size={20} />
          </button>

          {/* Modal Content */}
          <div className="px-6 py-4">
            {children}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default AddressInfoModel;