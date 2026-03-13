import { StyledSearchField } from './SearchField.styles';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchField = ({ value, onChange }: SearchFieldProps) => {
  return (
    <StyledSearchField
      placeholder="Search launches..."
      variant="outlined"
      size="small"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default SearchField;
