import { render, screen, fireEvent } from '@testing-library/react';
import Header from './Header';

describe('Header Component', () => {
  test('renders search field', () => {
    render(
      <Header
        search=""
        onSearchChange={jest.fn()}
        filter="all"
        onFilterChange={jest.fn()}
      />
    );

    const input = screen.getByPlaceholderText('Search launches...');
    expect(input).toBeInTheDocument();
  });

  test('calls onSearchChange when typing', () => {
    const handleSearchChange = jest.fn();

    render(
      <Header
        search=""
        onSearchChange={handleSearchChange}
        filter="all"
        onFilterChange={jest.fn()}
      />
    );

    const input = screen.getByPlaceholderText('Search launches...');

    fireEvent.change(input, {
      target: { value: 'Falcon' },
    });

    expect(handleSearchChange).toHaveBeenCalledWith('Falcon');
  });

  test('calls onFilterChange when favorites filter clicked', () => {
    const handleFilterChange = jest.fn();

    render(
      <Header
        search=""
        onSearchChange={jest.fn()}
        filter="all"
        onFilterChange={handleFilterChange}
      />
    );

    const favoritesButton = screen.getByText('FAVORITES');

    fireEvent.click(favoritesButton);

    expect(handleFilterChange).toHaveBeenCalledWith('favorites');
  });
});
