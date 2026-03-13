import { render, screen, fireEvent } from '@testing-library/react';
import LaunchCard from './LaunchCard';
import { useFavorites } from '../../hooks/useFavorites';
import type { Launch } from '../../types/types';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

jest.mock('../../hooks/useFavorites');

const mockedUseFavorites = useFavorites as jest.Mock;

const mockLaunch: Launch = {
  id: '1',
  name: 'Falcon 1',
  date_utc: '2006-03-24T22:30:00.000Z',
  details: 'First Falcon launch',
  success: true,
  links: {
    patch: {
      small: '',
      large: '',
    },
    webcast: null,
    wikipedia: null,
    article: null,
    youtube_id: null,
  },
};

describe('LaunchCard Component', () => {
  beforeEach(() => {
    mockedUseFavorites.mockReturnValue({
      toggleFavorite: jest.fn(),
      isFavorite: jest.fn(() => false),
    });
  });

  test('renders launch name and date', () => {
    render(<LaunchCard launch={mockLaunch} />);

    expect(screen.getByText('Falcon 1')).toBeInTheDocument();
  });

  test('navigates to launch details when card is clicked', () => {
    render(<LaunchCard launch={mockLaunch} />);

    const card = screen.getByText('Falcon 1');

    fireEvent.click(card);

    expect(mockNavigate).toHaveBeenCalledWith('/launch/1');
  });

  test('calls toggleFavorite when favorite button is clicked', () => {
    const toggleFavorite = jest.fn();

    mockedUseFavorites.mockReturnValue({
      toggleFavorite,
      isFavorite: jest.fn(() => false),
    });

    render(<LaunchCard launch={mockLaunch} />);

    const favoriteButton = screen.getByRole('button');

    fireEvent.click(favoriteButton);

    expect(toggleFavorite).toHaveBeenCalledWith('1');
  });
});
