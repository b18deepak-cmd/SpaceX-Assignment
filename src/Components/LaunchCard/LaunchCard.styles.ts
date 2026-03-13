import { styled } from '@mui/material/styles';
import { Card, CardContent, Box } from '@mui/material';

export const StyledCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12);
  }
`;

export const ImageWrapper = styled(Box)`
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

export const RocketImage = styled('img')`
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
`;

export const StyledContent = styled(CardContent)`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ActionRow = styled(Box)`
  display: flex;
  justify-content: flex-end;
`;
