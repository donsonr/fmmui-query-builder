// Jest setup file for testing environment
import '@testing-library/jest-dom';

// Mock window.performance for performance benchmarks
if (typeof window !== 'undefined' && !window.performance.now) {
  window.performance = window.performance || {};
  window.performance.now = Date.now || (() => +new Date());
}

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

