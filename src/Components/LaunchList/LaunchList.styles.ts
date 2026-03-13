import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';

export const LaunchListWrapper = styled(Box)`
  width: 100%;
  max-width: 1200px;
  margin: 80px auto 0 auto;
  padding: 24px;
  box-sizing: border-box;
`;

export const LaunchGrid = styled(Box)`
  display: grid;
  gap: 24px;

  grid-template-columns: 1fr;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 900px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const PaginationWrapper = styled(Box)`
  display: flex;
  justify-content: center;
  margin-top: 40px;
`;

export const EmptyState = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  grid-column: 1 / -1;
`;
