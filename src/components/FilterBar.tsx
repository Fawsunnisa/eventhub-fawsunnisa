
import type { EventFilters } from '../types/filters';

interface FilterBarProps {
  filters: EventFilters;
  onFilterChange: (filters: EventFilters) => void;
}

function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  const selectClass =
    'w-full rounded-lg border border-border bg-white px-3 py-3 text-sm text-ink outline-none focus:border-primary';

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <select
        className={selectClass}
        value={filters.category}
        onChange={(event) =>
          onFilterChange({ ...filters, category: event.target.value })
        }
      >
        <option value="">All Categories</option>
        <option value="Tech">Tech</option>
        <option value="Music">Music</option>
        <option value="Workshops">Workshops</option>
        <option value="Business">Business</option>
        <option value="Food">Food</option>
      </select>

      <select
        className={selectClass}
        value={filters.city}
        onChange={(event) =>
          onFilterChange({ ...filters, city: event.target.value })
        }
      >
        <option value="">All Cities</option>
        <option value="Colombo">Colombo</option>
        <option value="Kandy">Kandy</option>
        <option value="Galle">Galle</option>
        <option value="Jaffna">Jaffna</option>
      </select>
    </div>
  );
}

export default FilterBar;
