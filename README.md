This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [React Native - Environment Setup](https://reactnative.dev/docs/environment-setup) instructions till "Creating a new application" step, before proceeding.

## Step 1: Start the Metro Server

First, you will need to start **Metro**, the JavaScript _bundler_ that ships _with_ React Native.

To start Metro, run the following command from the _root_ of your React Native project:

```bash
# using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Start your Application

Let Metro Bundler run in its _own_ terminal. Open a _new_ terminal from the _root_ of your React Native project. Run the following command to start your _Android_ or _iOS_ app:

### For Android

```bash
# using npm
npm run android

# OR using Yarn
yarn android
```

### For iOS

```bash
# using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up _correctly_, you should see your new app running in your _Android Emulator_ or _iOS Simulator_ shortly provided you have set up your emulator/simulator correctly.

This is one way to run your app — you can also run it directly from within Android Studio and Xcode respectively.

## Step 3: Modifying your App

Now that you have successfully run the app, let's modify it.

1. Open `App.tsx` in your text editor of choice and edit some lines.
2. For **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Developer Menu** (<kbd>Ctrl</kbd> + <kbd>M</kbd> (on Window and Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (on macOS)) to see your changes!

   For **iOS**: Hit <kbd>Cmd ⌘</kbd> + <kbd>R</kbd> in your iOS Simulator to reload the app and see your changes!

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [Introduction to React Native](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you can't get this to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.

# Dev for iOS simulator

To debug with iOS simulator:

```sh
yarn ios --simulator="iPhone 15"
```

# Testing

This project includes comprehensive testing setup with both unit tests and E2E tests.

## Unit Tests

### Running Tests

```bash
# Run all tests
npm test
# or
yarn test

# Run tests in watch mode (recommended for TDD)
npm run test:watch
# or
yarn test:watch

# Run tests with coverage
npm run test:coverage
# or
yarn test:coverage
```

### Test Structure

- **Unit Tests**: Located in `__tests__` directories or `.test.tsx` files
- **Component Tests**: Example in `src/components/__tests__/Button.test.tsx`
- **Hook Tests**: Example in `src/hooks/__tests__/useCounter.test.ts`
- **Coverage Threshold**: 70% for branches, functions, lines, and statements

### Writing Tests

We use [@testing-library/react-native](https://callstack.github.io/react-native-testing-library/) for unit tests. Example:

```typescript
import {render, fireEvent} from '@testing-library/react-native';
import {Button} from '../Button';

test('button calls onPress when pressed', () => {
  const mockOnPress = jest.fn();
  const {getByText} = render(<Button title="Press me" onPress={mockOnPress} />);

  fireEvent.press(getByText('Press me'));
  expect(mockOnPress).toHaveBeenCalledTimes(1);
});
```

## E2E Tests

### Setup E2E Tests

E2E tests use [Detox](https://wix.github.io/Detox/). First-time setup:

```bash
# Install Detox CLI globally (optional)
npm install -g detox-cli

# For iOS, install applesimutils
brew tap wix/brew
brew install applesimutils
```

### Running E2E Tests

```bash
# Build the app for testing (iOS)
npm run test:e2e:build -- --configuration ios.sim.debug

# Run E2E tests (iOS)
npm run test:e2e -- --configuration ios.sim.debug

# Build the app for testing (Android)
npm run test:e2e:build -- --configuration android.emu.debug

# Run E2E tests (Android)
npm run test:e2e -- --configuration android.emu.debug
```

### E2E Test Structure

E2E tests are located in the `e2e/` directory. Example:

```typescript
import {device, element, by, expect as detoxExpect} from 'detox';

describe('App E2E', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  it('should display welcome screen', async () => {
    await detoxExpect(element(by.text('Step One'))).toBeVisible();
  });
});
```

# TypeScript

This project uses TypeScript 5.7+ with strict mode enabled.

## Type Checking

```bash
# Run TypeScript type checking
npm run type-check
# or
yarn type-check
```

## TypeScript Configuration

The project includes strict TypeScript settings:
- `strict: true` - All strict type checking options enabled
- `noUncheckedIndexedAccess: true` - Array/object access returns `T | undefined`
- `noUnusedLocals: true` - Report errors on unused local variables
- `noUnusedParameters: true` - Report errors on unused parameters
- Path aliases configured for cleaner imports:
  - `@/*` - Maps to `src/*`
  - `@components/*` - Maps to `src/components/*`
  - `@screens/*` - Maps to `src/screens/*`
  - `@utils/*` - Maps to `src/utils/*`
  - `@hooks/*` - Maps to `src/hooks/*`
  - `@types/*` - Maps to `src/types/*`

# Project Structure

```
jell_react_native_study/
├── src/
│   ├── components/     # Reusable components
│   ├── screens/        # Screen components
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   └── types/          # TypeScript type definitions
├── __tests__/          # Unit tests
├── e2e/                # E2E tests
├── App.tsx             # Main application component
└── package.json
```

# Code Quality

## Linting

```bash
npm run lint
# or
yarn lint
```

# Technology Stack

- **React Native**: 0.76.5
- **React**: 18.3.1
- **TypeScript**: 5.7.2
- **Testing**:
  - Jest: 29.7.0
  - @testing-library/react-native: 12.8.1
  - Detox: 20.28.2
- **Code Quality**:
  - ESLint
  - Prettier
