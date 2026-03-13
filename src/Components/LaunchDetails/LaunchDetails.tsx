import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { IconButton, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useSpaceLaunchList } from '../../hooks/useSpaceLaunchList';
import { API_URL } from '../../hooks/constants';
import fallbackImage from '../../assets/fallback-launch.png';
import { Launch } from '../../types/types';

import { formatDate } from '../../utils/utils';

import {
  DetailsWrapper,
  DetailsCard,
  PatchContainer,
  PatchImage,
  InfoSection,
  BackButtonWrapper,
} from './LaunchDetails.styles';

const LaunchDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, loading, error } = useSpaceLaunchList<Launch>(
    `${API_URL}/${id}`
  );

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Typography>Error: {error}</Typography>;
  if (!data) return null;

  return (
    <DetailsWrapper>
      <BackButtonWrapper>
        <IconButton
          onClick={() => navigate(-1)}
          title="Back to home page"
          aria-label="Back to home page"
        >
          <ArrowBackIcon />
        </IconButton>
      </BackButtonWrapper>

      <DetailsCard>
        <PatchContainer>
          {data?.links?.patch?.large && (
            <PatchImage
              src={data.links.patch.large || fallbackImage}
              alt={data.name}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = fallbackImage;
              }}
            />
          )}
        </PatchContainer>

        <InfoSection>
          <Typography variant="h4">{data.name}</Typography>

          <div>
            <Typography variant="subtitle2">Launch Date</Typography>

            <Typography>{formatDate(data.date_utc)}</Typography>
          </div>

          <div>
            <Typography variant="subtitle2">Description</Typography>

            <Typography>
              {data.details || 'No description available'}
            </Typography>
          </div>
        </InfoSection>
      </DetailsCard>
    </DetailsWrapper>
  );
};

export default LaunchDetails;
