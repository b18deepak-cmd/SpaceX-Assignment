import { render, screen, fireEvent } from '@testing-library/react';
import SearchField from './SearchField';

describe('SearchField', () => {
  test('renders search input', () => {
    render(<SearchField value="" onChange={() => {}} />);

    const input = screen.getByPlaceholderText('Search launches...');
    expect(input).toBeInTheDocument();
  });

  test('calls onChange when user types', () => {
    const handleChange = jest.fn();

    render(<SearchField value="" onChange={handleChange} />);

    const input = screen.getByPlaceholderText('Search launches...');

    fireEvent.change(input, {
      target: { value: 'Falcon' },
    });

    expect(handleChange).toHaveBeenCalledWith('Falcon');
  });
});
