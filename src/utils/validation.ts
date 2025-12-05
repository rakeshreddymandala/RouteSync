/**
 * Validation Utility
 * 
 * Common validation functions for forms and user input.
 */

import { VALIDATION } from '@/config/app.config';

export const validators = {
  // Phone number validation (Indian format)
  phoneNumber: (phone: string): boolean => {
    return VALIDATION.PHONE_REGEX.test(phone);
  },

  // Email validation
  email: (email: string): boolean => {
    return VALIDATION.EMAIL_REGEX.test(email);
  },

  // Required field
  required: (value: any): boolean => {
    if (typeof value === 'string') {
      return value.trim().length > 0;
    }
    return value !== null && value !== undefined;
  },

  // Min length
  minLength: (value: string, min: number): boolean => {
    return value.trim().length >= min;
  },

  // Max length
  maxLength: (value: string, max: number): boolean => {
    return value.trim().length <= max;
  },

  // Number range
  numberRange: (value: number, min: number, max: number): boolean => {
    return value >= min && value <= max;
  },

  // Price validation
  price: (price: number): boolean => {
    return price >= VALIDATION.MIN_RIDE_PRICE && price <= VALIDATION.MAX_RIDE_PRICE;
  },

  // Seats validation
  seats: (seats: number): boolean => {
    return seats >= VALIDATION.MIN_SEATS && seats <= VALIDATION.MAX_SEATS;
  },

  // File size validation
  fileSize: (size: number): boolean => {
    return size <= VALIDATION.MAX_UPLOAD_SIZE;
  },

  // OTP validation (6 digits)
  otp: (otp: string): boolean => {
    return /^\d{6}$/.test(otp);
  },

  // Vehicle number validation (Indian format)
  vehicleNumber: (number: string): boolean => {
    // Format: XX 00 XX 0000 or XX00XX0000
    return /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/.test(number.replace(/\s/g, ''));
  },
};

// Error message generator
export const validationErrors = {
  phoneNumber: 'Please enter a valid 10-digit phone number',
  email: 'Please enter a valid email address',
  required: (field: string) => `${field} is required`,
  minLength: (field: string, min: number) => `${field} must be at least ${min} characters`,
  maxLength: (field: string, max: number) => `${field} must be less than ${max} characters`,
  price: 'Price must be between ₹10 and ₹10,000',
  seats: 'Seats must be between 1 and 7',
  otp: 'Please enter a valid 6-digit OTP',
  vehicleNumber: 'Please enter a valid vehicle number',
};
