// ─── TransportConnection Contract Tests ──────────────────────────────────────
// Import and run this suite in any package implementing TransportConnection
// Usage: transportConnectionContract(() => createYourConnection())

import { describe, expect, it } from 'vitest';
import type { TransportConnection } from '../../types/provider.js';
import { createTestDevice } from '../index.js';

export const transportConnectionContract = (makeConnection: () => TransportConnection): void => {
  describe('TransportConnection contract', () => {
    it('has a transport property', () => {
      const connection = makeConnection();
      expect(typeof connection.transport).toBe('string');
    });

    it('connect returns a Result<ConnectionStatus> — does not throw', async () => {
      const connection = makeConnection();
      const device = createTestDevice();
      const result = await connection.connect(device.id);
      expect(result).toHaveProperty('ok');
    });

    it('disconnect returns a Result — does not throw', async () => {
      const connection = makeConnection();
      const device = createTestDevice();
      const result = await connection.disconnect(device.id);
      expect(result).toHaveProperty('ok');
    });

    it('isReachable returns a Result<boolean> — does not throw', async () => {
      const connection = makeConnection();
      const device = createTestDevice();
      const result = await connection.isReachable(device.id);
      expect(result).toHaveProperty('ok');
    });

    it('status returns a synchronous ConnectionStatus', () => {
      const connection = makeConnection();
      const device = createTestDevice();
      const status = connection.status(device.id);
      expect(status).toHaveProperty('type');
    });

    it('ConnectionStatus type is one of the valid variants', () => {
      const connection = makeConnection();
      const device = createTestDevice();
      const status = connection.status(device.id);
      expect(['connected', 'disconnected', 'connecting', 'error']).toContain(status.type);
    });
  });
};
