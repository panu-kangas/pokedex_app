// `@testing-library/jest-dom/vitest` augments the `vitest` that resolves from jest-dom's
// root install, which breaks when npm nests vitest under this workspace. This one resolves
// from apps/web. The signatures must match vitest's own declarations exactly.
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-empty-object-type */
import 'vitest';
import type { TestingLibraryMatchers } from '@testing-library/jest-dom/matchers';

declare module 'vitest' {
  interface Assertion<T = any> extends TestingLibraryMatchers<any, T> {}
  interface AsymmetricMatchersContaining extends TestingLibraryMatchers<any, any> {}
}
