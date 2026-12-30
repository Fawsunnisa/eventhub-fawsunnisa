import type { EventFilters } from '../types/filters';

interface FilterBarProps {
  filters: EventFilters;
  onFilterChange: (filters: EventFilters) => void;
}

function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  return (
    <div className="filter-bar">
      <select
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