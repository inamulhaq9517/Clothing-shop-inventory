import React from 'react';

// Props expected by the Modal component
interface ModalProps {
  isOpen: boolean;      // Is the modal open or not?
  onClose: () => void;  // Function to close the modal
  title: string;        // Title of the modal
  children: React.ReactNode; // Content to display inside the modal (e.g., a form)
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  // If isOpen is false, render nothing
  if (!isOpen) return null;

  return (
    // 1. Overlay (gray background)
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={onClose} // Closes when clicking the background
    >
      {/* 2. Modal Content (white box) */}
      <div 
        className="relative w-full max-w-lg p-6 bg-white rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()} // Won't close when clicking inside the modal
      >
        {/* 3. Modal Header (title and close button) */}
        <div className="flex items-start justify-between pb-4 border-b rounded-t">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <button
            type="button"
            className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ml-auto inline-flex justify-center items-center"
            onClick={onClose}
          >
            {/* 'X' icon */}
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
            <span className="sr-only">Close modal</span>
          </button>
        </div>
        
        {/* 4. Modal Body (our form goes here) */}
        <div className="pt-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;