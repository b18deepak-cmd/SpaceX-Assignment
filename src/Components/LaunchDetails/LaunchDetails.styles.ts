import { styled } from '@mui/material/styles';
import { Box, Card } from '@mui/material';

export const DetailsWrapper = styled(Box)`
  max-width: 1000px;
  margin: 100px auto;
  padding: 24px;
  box-sizing: border-box;
`;

export const DetailsCard = styled(Card)`
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 40px;
  padding: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

export const PatchContainer = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PatchImage = styled('img')`
  max-width: 200px;
  object-fit: contain;
`;

export const InfoSection = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const BackButtonWrapper = styled(Box)`
  margin-bottom: 24px;
`;
