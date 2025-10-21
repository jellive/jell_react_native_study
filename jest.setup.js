import '@testing-library/react-native/extend-expect';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Mock react-native modules
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter');

// Set timeout for all tests
jest.setTimeout(10000);

// Global test setup
global.console = {
  ...console,
  // Suppress console errors/warnings in tests
  error: jest.fn(),
  warn: jest.fn(),
};
