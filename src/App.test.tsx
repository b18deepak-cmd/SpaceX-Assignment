import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders header search input', () => {
    render(<App />);

    const searchInput = screen.getByPlaceholderText('Search launches...');
    expect(searchInput).toBeInTheDocument();
  });
});
