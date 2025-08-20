import { describe, it, expect } from 'vitest';
import { formatCurrency, formatDate, getStatusColor, debounce } from '../lib/utils';

describe('Utility Functions', () => {
  describe('formatCurrency', () => {
    it('formats positive numbers correctly', () => {
      expect(formatCurrency(299.99)).toBe('$299.99');
      expect(formatCurrency(1000)).toBe('$1,000.00');
      expect(formatCurrency(0.5)).toBe('$0.50');
    });

    it('formats zero correctly', () => {
      expect(formatCurrency(0)).toBe('$0.00');
    });

    it('handles negative numbers', () => {
      expect(formatCurrency(-50.25)).toBe('-$50.25');
    });
  });

  describe('formatDate', () => {
    it('formats ISO date strings correctly', () => {
      const dateString = '2024-01-15T10:30:00Z';
      const formatted = formatDate(dateString);
      
      // Should include month, day, year, and time
      expect(formatted).toMatch(/Jan 15, 2024/);
      expect(formatted).toMatch(/\d{1,2}:\d{2}/); // Time format
    });

    it('handles different date formats', () => {
      const dateString = '2023-12-25T15:45:30Z';
      const formatted = formatDate(dateString);
      
      expect(formatted).toMatch(/Dec 25, 2023/);
    });
  });

  describe('getStatusColor', () => {
    it('returns correct colors for each status', () => {
      expect(getStatusColor('completed')).toBe('text-green-600 bg-green-100');
      expect(getStatusColor('pending')).toBe('text-yellow-600 bg-yellow-100');
      expect(getStatusColor('processing')).toBe('text-blue-600 bg-blue-100');
      expect(getStatusColor('cancelled')).toBe('text-red-600 bg-red-100');
    });

    it('returns default color for unknown status', () => {
      expect(getStatusColor('unknown')).toBe('text-gray-600 bg-gray-100');
      expect(getStatusColor('')).toBe('text-gray-600 bg-gray-100');
    });
  });

  describe('debounce', () => {
    it('delays function execution', async () => {
      let callCount = 0;
      const debouncedFn = debounce(() => {
        callCount++;
      }, 100);

      debouncedFn();
      debouncedFn();
      debouncedFn();

      // Should not be called immediately
      expect(callCount).toBe(0);

      // Wait for debounce delay
      await new Promise(resolve => setTimeout(resolve, 150));
      
      // Should be called only once after delay
      expect(callCount).toBe(1);
    });

    it('cancels previous calls when called multiple times', async () => {
      let lastValue = '';
      const debouncedFn = debounce((value: string) => {
        lastValue = value;
      }, 100);

      debouncedFn('first');
      setTimeout(() => debouncedFn('second'), 50);
      setTimeout(() => debouncedFn('third'), 75);

      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Should only execute the last call
      expect(lastValue).toBe('third');
    });
  });
});
