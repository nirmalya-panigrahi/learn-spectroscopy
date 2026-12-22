import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom does not implement scrollTo by default
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true,
});
