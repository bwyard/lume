// ─── LightingProvider Contract Tests ─────────────────────────────────────────
// Import and run this suite in any package implementing LightingProvider
// Usage: lightingProviderContract(() => createYourProvider())

import { describe, expect, it } from 'vitest';
import type { SceneId } from '../../types/ids.js';
import type { LightingProvider } from '../../types/provider.js';
import { isErr, isOk } from '../../types/result.js';
import { createTestDevice, createTestLightState } from '../index.js';

export const lightingProviderContract = (makeProvider: () => LightingProvider): void => {
  describe('LightingProvider contract', () => {
    it('discover returns a Result — does not throw', async () => {
      const provider = makeProvider();
      const result = await provider.discover();
      expect(result).toHaveProperty('ok');
    });

    it('discover Ok value is an array', async () => {
      const provider = makeProvider();
      const result = await provider.discover();
      if (isOk(result)) {
        expect(Array.isArray(result.value)).toBe(true);
      }
    });

    it('getState returns a Result — does not throw', async () => {
      const provider = makeProvider();
      const device = createTestDevice();
      const result = await provider.getState(device.id);
      expect(result).toHaveProperty('ok');
    });

    it('setState returns a Result — does not throw', async () => {
      const provider = makeProvider();
      const device = createTestDevice();
      const state = createTestLightState();
      const result = await provider.setState(device.id, state);
      expect(result).toHaveProperty('ok');
    });

    it('setState Err is an error value — does not throw', async () => {
      const provider = makeProvider();
      const device = createTestDevice();
      const state = createTestLightState();
      const result = await provider.setState(device.id, state);
      if (isErr(result)) {
        expect(result.error).toHaveProperty('type');
      }
    });

    it('setColor returns a Result — does not throw', async () => {
      const provider = makeProvider();
      const device = createTestDevice();
      const result = await provider.setColor(device.id, { type: 'rgb', r: 255, g: 0, b: 0 });
      expect(result).toHaveProperty('ok');
    });

    it('setBrightness returns a Result — does not throw', async () => {
      const provider = makeProvider();
      const device = createTestDevice();
      const result = await provider.setBrightness(device.id, 50);
      expect(result).toHaveProperty('ok');
    });

    it('setScene returns a Result — does not throw', async () => {
      const provider = makeProvider();
      const device = createTestDevice();
      const result = await provider.setScene(device.id, 'test-scene' as SceneId);
      expect(result).toHaveProperty('ok');
    });

    it('setOn returns a Result — does not throw', async () => {
      const provider = makeProvider();
      const device = createTestDevice();
      const result = await provider.setOn(device.id, true);
      expect(result).toHaveProperty('ok');
    });
  });
};
