import { render, screen } from '@testing-library/react';
import LaunchDetails from './LaunchDetails';
import { useSpaceLaunchList } from '../../hooks/useSpaceLaunchList';

jest.mock('../../hooks/useSpaceLaunchList');

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ id: '1' }),
  useNavigate: () => jest.fn(),
}));

const mockedUseFetch = useSpaceLaunchList as jest.Mock;

const mockLaunch = {
  id: '1',
  name: 'Falcon 1',
  date_utc: '2006-03-24T22:30:00.000Z',
  details: 'First Falcon launch',
  links: {
    patch: {
      small: '',
      large: '',
    },
  },
};

describe('LaunchDetails Component', () => {
  test('renders loading state', () => {
    mockedUseFetch.mockReturnValue({
      data: null,
      loading: true,
      error: null,
    });

    render(<LaunchDetails />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  test('renders error state', () => {
    mockedUseFetch.mockReturnValue({
      data: null,
      loading: false,
      error: 'Failed to fetch',
    });

    render(<LaunchDetails />);

    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });

  test('renders launch details', () => {
    mockedUseFetch.mockReturnValue({
      data: mockLaunch,
      loading: false,
      error: null,
    });

    render(<LaunchDetails />);

    expect(screen.getByText('Falcon 1')).toBeInTheDocument();
    expect(screen.getByText('Launch Date')).toBeInTheDocument();
    expect(screen.getByText('First Falcon launch')).toBeInTheDocument();
  });

  test('renders back button', () => {
    mockedUseFetch.mockReturnValue({
      data: mockLaunch,
      loading: false,
      error: null,
    });

    render(<LaunchDetails />);

    const backButton = screen.getByLabelText('Back to home page');
    expect(backButton).toBeInTheDocument();
  });
});
