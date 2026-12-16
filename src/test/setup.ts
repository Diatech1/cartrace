import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

window.scrollTo = (() => {}) as typeof window.scrollTo;
Element.prototype.scrollIntoView = (() => {}) as typeof Element.prototype.scrollIntoView;

afterEach(() => {
  cleanup();
});
