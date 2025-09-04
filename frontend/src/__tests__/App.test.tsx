import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HomePage from '../pages/HomePage';

describe('App Component', () => {
  it('renders hello heading', () => {
    render(<HomePage />);
    const heading = screen.getByText(/helloo/i);
    expect(heading).toBeInTheDocument();
  });
});
