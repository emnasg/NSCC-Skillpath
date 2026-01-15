import { toast as sonnerToast } from 'sonner';

/**
 * Centralized toast notification system
 * Wraps sonner for consistent toast usage across the app
 */

export const toast = {
  /**
   * Show success toast
   */
  success: (message, options = {}) => {
    return sonnerToast.success(message, {
      duration: 3000,
      ...options,
    });
  },

  /**
   * Show error toast
   */
  error: (message, options = {}) => {
    return sonnerToast.error(message, {
      duration: 4000,
      ...options,
    });
  },

  /**
   * Show info toast
   */
  info: (message, options = {}) => {
    return sonnerToast.info(message, {
      duration: 3000,
      ...options,
    });
  },

  /**
   * Show warning toast
   */
  warning: (message, options = {}) => {
    return sonnerToast.warning(message, {
      duration: 3000,
      ...options,
    });
  },

  /**
   * Show loading toast
   */
  loading: (message, options = {}) => {
    return sonnerToast.loading(message, options);
  },

  /**
   * Dismiss toast
   */
  dismiss: (toastId) => {
    sonnerToast.dismiss(toastId);
  },
};

