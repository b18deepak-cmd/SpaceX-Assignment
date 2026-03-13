import { render, screen } from '@testing-library/react';
import LaunchList from './LaunchList';

import { useSpaceLaunchList } from '../../hooks/useSpaceLaunchList';
import { useFavorites } from '../../hooks/useFavorites';

jest.mock('../../hooks/useSpaceLaunchList');
jest.mock('../../hooks/useFavorites');
jest.mock('../LaunchCard/LaunchCard', () => () => <div>Launch Card</div>);

const mockedUseFetch = useSpaceLaunchList as jest.Mock;
const mockedUseFavorites = useFavorites as jest.Mock;

const mockLaunches = [
  {
    id: '1',
    name: 'Falcon 1',
    date_utc: '2006-03-24',
    links: { patch: { small: '', large: '' } },
  },
  {
    id: '2',
    name: 'Falcon 9',
    date_utc: '2010-06-04',
    links: { patch: { small: '', large: '' } },
  },
];

describe('LaunchList Component', () => {
  beforeEach(() => {
    mockedUseFavorites.mockReturnValue({
      isFavorite: jest.fn(() => false),
    });
  });

  test('renders loading state', () => {
    mockedUseFetch.mockReturnValue({
      data: null,
      loading: true,
      error: null,
    });

    render(<LaunchList search="" filter="all" />);

    expect(screen.getByText('Loading launches...')).toBeInTheDocument();
  });

  test('renders error state', () => {
    mockedUseFetch.mockReturnValue({
      data: null,
      loading: false,
      error: 'Failed to fetch',
    });

    render(<LaunchList search="" filter="all" />);

    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });

  test('renders launch cards', () => {
    mockedUseFetch.mockReturnValue({
      data: mockLaunches,
      loading: false,
      error: null,
    });

    render(<LaunchList search="" filter="all" />);

    expect(screen.getAllByText('Launch Card').length).toBeGreaterThan(0);
  });

  test('shows empty state when no launches match search', () => {
    mockedUseFetch.mockReturnValue({
      data: mockLaunches,
      loading: false,
      error: null,
    });

    render(<LaunchList search="Nonexistent" filter="all" />);

    expect(screen.getByText('No records found')).toBeInTheDocument();
  });
});
