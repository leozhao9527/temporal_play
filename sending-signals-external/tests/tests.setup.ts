import path from 'node:path';

import dotenvx from '@dotenvx/dotenvx';
import { afterEach, vi } from 'vitest';

dotenvx.config({
  path: path.join(import.meta.dirname, '../.env.test'),
});

afterEach(() => {
  vi.clearAllMocks();
  vi.clearAllTimers();
});
