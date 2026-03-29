import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero title, profile name and projects heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Profile' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: '고하늘' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Projects/i })).toBeInTheDocument();
});
