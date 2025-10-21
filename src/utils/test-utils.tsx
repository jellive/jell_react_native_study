import React, {type ReactElement} from 'react';
import {render, type RenderOptions} from '@testing-library/react-native';

/**
 * Custom render function that wraps components with common providers
 * This is useful for testing components that rely on context providers
 */
const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => {
  // Add your providers here as needed
  const AllTheProviders = ({children}: {children: React.ReactNode}) => {
    return <>{children}</>;
  };

  return render(ui, {wrapper: AllTheProviders, ...options});
};

// Re-export everything from testing library
export * from '@testing-library/react-native';

// Override render method
export {customRender as render};
