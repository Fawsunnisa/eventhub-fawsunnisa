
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
      className="w-full rounded-lg border border-border px-3 py-3 text-sm text-ink outline-none focus:border-primary"
    />
  );
}

export default SearchInput;
