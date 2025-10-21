import React from 'react';
import {fireEvent} from '@testing-library/react-native';
import {render} from '../../utils/test-utils';
import {Button} from '../Button';

describe('Button Component', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders correctly with title', () => {
      const {getByText} = render(
        <Button title="Click me" onPress={mockOnPress} />
      );

      expect(getByText('Click me')).toBeTruthy();
    });

    it('renders with primary variant by default', () => {
      const {getByText} = render(
        <Button title="Primary" onPress={mockOnPress} />
      );

      const button = getByText('Primary');
      expect(button).toBeTruthy();
    });

    it('renders with secondary variant', () => {
      const {getByText} = render(
        <Button title="Secondary" onPress={mockOnPress} variant="secondary" />
      );

      expect(getByText('Secondary')).toBeTruthy();
    });

    it('renders with danger variant', () => {
      const {getByText} = render(
        <Button title="Delete" onPress={mockOnPress} variant="danger" />
      );

      expect(getByText('Delete')).toBeTruthy();
    });
  });

  describe('Interaction', () => {
    it('calls onPress when pressed', () => {
      const {getByText} = render(
        <Button title="Press me" onPress={mockOnPress} />
      );

      fireEvent.press(getByText('Press me'));
      expect(mockOnPress).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when disabled', () => {
      const {getByText} = render(
        <Button title="Disabled" onPress={mockOnPress} disabled />
      );

      fireEvent.press(getByText('Disabled'));
      expect(mockOnPress).not.toHaveBeenCalled();
    });

    it('does not call onPress when loading', () => {
      const {getByTestId} = render(
        <Button title="Loading" onPress={mockOnPress} loading testID="button" />
      );

      fireEvent.press(getByTestId('button'));
      expect(mockOnPress).not.toHaveBeenCalled();
    });
  });

  describe('Loading State', () => {
    it('shows loading indicator when loading', () => {
      const {getByTestId, queryByText} = render(
        <Button
          title="Submit"
          onPress={mockOnPress}
          loading
          testID="submit-button"
        />
      );

      expect(getByTestId('submit-button-loading')).toBeTruthy();
      expect(queryByText('Submit')).toBeNull();
    });

    it('does not show loading indicator when not loading', () => {
      const {queryByTestId, getByText} = render(
        <Button title="Submit" onPress={mockOnPress} testID="submit-button" />
      );

      expect(queryByTestId('submit-button-loading')).toBeNull();
      expect(getByText('Submit')).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('has correct accessibility role', () => {
      const {getByRole} = render(
        <Button title="Accessible" onPress={mockOnPress} />
      );

      expect(getByRole('button')).toBeTruthy();
    });

    it('has correct accessibility state when disabled', () => {
      const {getByRole} = render(
        <Button title="Disabled" onPress={mockOnPress} disabled />
      );

      const button = getByRole('button');
      expect(button.props.accessibilityState?.disabled).toBe(true);
    });

    it('has correct accessibility state when loading', () => {
      const {getByRole} = render(
        <Button title="Loading" onPress={mockOnPress} loading />
      );

      const button = getByRole('button');
      expect(button.props.accessibilityState?.disabled).toBe(true);
    });
  });

  describe('TestID', () => {
    it('applies custom testID', () => {
      const {getByTestId} = render(
        <Button title="Test" onPress={mockOnPress} testID="custom-button" />
      );

      expect(getByTestId('custom-button')).toBeTruthy();
    });
  });
});
