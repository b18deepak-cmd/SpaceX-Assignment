import { styled } from '@mui/material/styles';
import {
  AppBar,
  Toolbar,
  Box,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';

export const StyledAppBar = styled(AppBar)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;

  background: white;
  color: black;

  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  z-index: 1200;
`;

export const StyledToolbar = styled(Toolbar)`
  display: flex;
  justify-content: center;
`;

export const HeaderContainer = styled(Box)`
  width: 100%;
  max-width: 1100px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
`;

export const SearchWrapper = styled(Box)`
  flex: 1;
  max-width: 450px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

export const StyledToggleGroup = styled(ToggleButtonGroup)`
  border-radius: 8px;
`;

export const StyledToggleButton = styled(ToggleButton)`
  text-transform: none;
  font-weight: 500;
  padding: 6px 18px;

  &.Mui-selected {
    background-color: #1976d2;
    color: white;
  }
`;
