import { Typography, IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useNavigate } from 'react-router-dom';

import type { Launch } from '../../types/types';
import { useFavorites } from '../../hooks/useFavorites';
import { formatDate } from '../../utils/utils';
import fallbackImage from '../../assets/fallback-launch.png';

import {
  StyledCard,
  ImageWrapper,
  RocketImage,
  StyledContent,
  ActionRow,
} from './LaunchCard.styles';

interface LaunchCardProps {
  launch: Launch;
}

const LaunchCard = ({ launch }: LaunchCardProps) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(launch.id);

  const handleNavigate = () => {
    navigate(`/launch/${launch.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(launch.id);
  };

  return (
    <StyledCard onClick={handleNavigate}>
      <ImageWrapper>
        <RocketImage
          src={launch.links.patch.small || fallbackImage}
          alt={launch.name}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = fallbackImage;
          }}
        />
      </ImageWrapper>

      <StyledContent>
        <Typography variant="h6">{launch.name}</Typography>

        <Typography variant="body2">{formatDate(launch.date_utc)}</Typography>

        <ActionRow>
          <IconButton onClick={handleFavoriteClick}>
            <FavoriteIcon
              fontSize="small"
              color={favorite ? 'error' : 'disabled'}
            />
          </IconButton>
        </ActionRow>
      </StyledContent>
    </StyledCard>
  );
};

export default LaunchCard;
