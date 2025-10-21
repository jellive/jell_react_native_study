import React from 'react';
import {render, screen} from '@testing-library/react-native';
import App from '../App';

describe('App Component', () => {
  it('renders without crashing', () => {
    const {container} = render(<App />);
    expect(container).toBeTruthy();
  });

  it('displays all section titles', () => {
    render(<App />);

    expect(screen.getByText('Step One')).toBeTruthy();
    expect(screen.getByText('See Your Changes')).toBeTruthy();
    expect(screen.getByText('Debug')).toBeTruthy();
    expect(screen.getByText('Learn More')).toBeTruthy();
  });

  it('displays the highlighted text correctly', () => {
    render(<App />);

    const highlightedText = screen.getByText('App.tsx');
    expect(highlightedText).toBeTruthy();
  });

  it('displays instructions in Step One section', () => {
    render(<App />);

    expect(
      screen.getByText(/Edit/i, {exact: false})
    ).toBeTruthy();
    expect(
      screen.getByText(/to change this screen/i, {exact: false})
    ).toBeTruthy();
  });

  it('contains the Learn More section description', () => {
    render(<App />);

    expect(
      screen.getByText('Read the docs to discover what to do next:')
    ).toBeTruthy();
  });
});
