import {
  StyledAppBar,
  StyledToolbar,
  HeaderContainer,
  SearchWrapper,
  StyledToggleGroup,
  StyledToggleButton,
} from './Header.styles';

import SearchField from '../SearchField/SearchField';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  filter: 'all' | 'favorites';
  onFilterChange: (value: 'all' | 'favorites') => void;
}

const Header = ({
  search,
  onSearchChange,
  filter,
  onFilterChange,
}: HeaderProps) => {
  const handleFilterChange = (
    _: React.MouseEvent<HTMLElement>,
    value: 'all' | 'favorites'
  ) => {
    if (value) {
      onFilterChange(value);
    }
  };

  return (
    <StyledAppBar position="static">
      <StyledToolbar disableGutters>
        <HeaderContainer>
          <SearchWrapper>
            <SearchField value={search} onChange={onSearchChange} />
          </SearchWrapper>

          <StyledToggleGroup
            value={filter}
            exclusive
            onChange={handleFilterChange}
          >
            <StyledToggleButton value="all">ALL</StyledToggleButton>

            <StyledToggleButton value="favorites">FAVORITES</StyledToggleButton>
          </StyledToggleGroup>
        </HeaderContainer>
      </StyledToolbar>
    </StyledAppBar>
  );
};

export default Header;
