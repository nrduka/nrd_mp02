import { SearchIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToyCategory, ToySeries } from '../types'
import type { ToyFilters, ToySortOption } from '../types'

interface ToyFilterBarProps {
  filters: ToyFilters
  onFiltersChange: (newFilters: ToyFilters) => void
}

const SORT_OPTION_LIST: { value: ToySortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'priceLowToHigh', label: 'Price: low to high' },
  { value: 'priceHighToLow', label: 'Price: high to low' },
  { value: 'topRated', label: 'Top rated' },
]

function ToyFilterBar({ filters, onFiltersChange }: ToyFilterBarProps) {
  return (
    <div className="filter_bar">
      <div className="filter_search">
        <SearchIcon className="filter_search_icon" />
        <Input
          type="search"
          placeholder="Search toys..."
          aria-label="Search toys"
          value={filters.searchText}
          onChange={(event) => onFiltersChange({ ...filters, searchText: event.target.value })}
          className="pl-8"
        />
      </div>

      <div className="filter_selects">
        <Select
          value={filters.series}
          onValueChange={(selectedSeries) => onFiltersChange({ ...filters, series: selectedSeries })}>
          <SelectTrigger className="w-full md:w-36" aria-label="Filter by series">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All series</SelectItem>
            {Object.values(ToySeries).map((series) => (
              <SelectItem key={series} value={series}>{series}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.category}
          onValueChange={(selectedCategory) => onFiltersChange({ ...filters, category: selectedCategory })}
        >
          <SelectTrigger className="w-full md:w-36" aria-label="Filter by category">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {Object.values(ToyCategory).map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.sortOption}
          onValueChange={(selectedSortOption) => onFiltersChange({ ...filters, sortOption: selectedSortOption })}>
          <SelectTrigger className="w-full md:w-44" aria-label="Sort toys">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTION_LIST.map((sortOption) => (
              <SelectItem key={sortOption.value} value={sortOption.value}>
                {sortOption.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

export default ToyFilterBar