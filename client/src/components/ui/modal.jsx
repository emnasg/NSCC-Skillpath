import { useEffect } from "react";

/**
 * Base Modal Component - Reusable modal wrapper
 */
export const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <div className="bg-white flex flex-col gap-6 p-6 rounded-xl w-full max-w-[490px] mx-4">
        {children}
      </div>
    </div>
  );
};

/**
 * Modal Title Component
 */
export const ModalTitle = ({ children }) => {
  return (
    <h2 className="text-2xl font-extrabold leading-[1.5] tracking-[-0.36px] text-black">
      {children}
    </h2>
  );
};

/**
 * Modal Actions Component - Footer buttons container
 */
export const ModalActions = ({ children }) => {
  return (
    <div className="flex items-center justify-between w-full">
      {children}
    </div>
  );
};
