import { useState } from 'react';
import { Typography, Pagination } from '@mui/material';
import { useSpaceLaunchList } from '../../hooks/useSpaceLaunchList';
import { useFavorites } from '../../hooks/useFavorites';
import { API_URL } from '../../hooks/constants';
import { Launch } from '../../types/types';

import LaunchCard from '../LaunchCard/LaunchCard';

import {
  LaunchListWrapper,
  LaunchGrid,
  PaginationWrapper,
  EmptyState,
} from './LaunchList.styles';

interface LaunchListProps {
  search: string;
  filter: 'all' | 'favorites';
}

const LaunchList = ({ search, filter }: LaunchListProps) => {
  const { data, loading, error } = useSpaceLaunchList<Launch[]>(API_URL);

  const { isFavorite } = useFavorites();

  const [page, setPage] = useState(() => {
    const saved = localStorage.getItem('launch_page');
    return saved ? Number(saved) : 1;
  });

  const launchesPerPage = 6;

  if (loading) {
    return (
      <LaunchListWrapper>
        <Typography>Loading launches...</Typography>
      </LaunchListWrapper>
    );
  }

  if (error) {
    return (
      <LaunchListWrapper>
        <Typography>Error: {error}</Typography>
      </LaunchListWrapper>
    );
  }

  if (!data) return null;

  const filteredLaunches = data
    .filter((launch) =>
      launch.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((launch) =>
      filter === 'favorites' ? isFavorite(launch.id) : true
    );

  const pageCount = Math.ceil(filteredLaunches.length / launchesPerPage);

  const safePage = page > pageCount ? 1 : page;

  const startIndex = (safePage - 1) * launchesPerPage;
  const endIndex = startIndex + launchesPerPage;

  const paginatedLaunches = filteredLaunches.slice(startIndex, endIndex);

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    localStorage.setItem('launch_page', value.toString());
  };

  return (
    <LaunchListWrapper>
      <LaunchGrid>
        {paginatedLaunches.length === 0 ? (
          <EmptyState>
            <Typography>No records found</Typography>
          </EmptyState>
        ) : (
          paginatedLaunches.map((launch) => (
            <LaunchCard key={launch.id} launch={launch} />
          ))
        )}
      </LaunchGrid>

      {pageCount > 1 && (
        <PaginationWrapper>
          <Pagination
            count={pageCount}
            page={safePage}
            onChange={handlePageChange}
            color="primary"
          />
        </PaginationWrapper>
      )}
    </LaunchListWrapper>
  );
};

export default LaunchList;
