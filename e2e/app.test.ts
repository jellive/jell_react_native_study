import {device, element, by, expect as detoxExpect} from 'detox';

describe('App E2E Tests', () => {
  beforeAll(async () => {
    await device.launchApp({
      newInstance: true,
      permissions: {notifications: 'YES'},
    });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should display welcome screen', async () => {
    await detoxExpect(element(by.text('Step One'))).toBeVisible();
  });

  it('should show app content after launch', async () => {
    await detoxExpect(element(by.text('See Your Changes'))).toBeVisible();
    await detoxExpect(element(by.text('Debug'))).toBeVisible();
    await detoxExpect(element(by.text('Learn More'))).toBeVisible();
  });

  it('should be able to scroll', async () => {
    await element(by.text('Learn More')).swipe('up', 'slow', 0.5);
    await detoxExpect(element(by.text('Step One'))).toBeVisible();
  });
});
