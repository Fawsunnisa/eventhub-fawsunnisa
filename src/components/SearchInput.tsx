interface SearchInputProps {
  search: string;
  onSearchChange: (value: string) => void;
}

function SearchInput({ search, onSearchChange }: SearchInputProps) {
  return (
    <input
      type="text"
      placeholder="Search by event, venue or city"
      value={search}
      onChange={(event) => onSearchChange(event.target.value)}
    />
  );
}

export default SearchInput;