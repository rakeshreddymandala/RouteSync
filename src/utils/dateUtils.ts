/**
 * Date/Time Utility
 * 
 * Common date and time formatting functions.
 */

import { format, formatDistance, formatRelative, isToday, isTomorrow, parseISO } from 'date-fns';

export const dateUtils = {
  // Format date for display
  formatDate: (date: string | Date, formatStr: string = 'MMM dd, yyyy'): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
  },

  // Format time for display
  formatTime: (date: string | Date, formatStr: string = 'hh:mm a'): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
  },

  // Format date and time together
  formatDateTime: (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'MMM dd, yyyy hh:mm a');
  },

  // Relative time (e.g., "2 hours ago")
  formatRelativeTime: (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistance(dateObj, new Date(), { addSuffix: true });
  },

  // Smart date formatting (Today, Tomorrow, or full date)
  formatSmartDate: (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    
    if (isToday(dateObj)) {
      return `Today, ${format(dateObj, 'hh:mm a')}`;
    }
    
    if (isTomorrow(dateObj)) {
      return `Tomorrow, ${format(dateObj, 'hh:mm a')}`;
    }
    
    return format(dateObj, 'MMM dd, hh:mm a');
  },

  // Check if date is in the past
  isPast: (date: string | Date): boolean => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return dateObj < new Date();
  },

  // Check if date is in the future
  isFuture: (date: string | Date): boolean => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return dateObj > new Date();
  },

  // Get time remaining until date
  getTimeRemaining: (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistance(dateObj, new Date());
  },
};
