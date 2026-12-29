interface SearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

function SearchBar({ search, onSearchChange }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search by event, venue or city"
      value={search}
      onChange={(event) => onSearchChange(event.target.value)}
    />
  );
}

export default SearchBar;