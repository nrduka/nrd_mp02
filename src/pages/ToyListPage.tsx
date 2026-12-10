import { useState } from 'react'
import { Button } from '@/components/ui/button'
import ToyCard from '../components/ToyCard'
import ToyFilterBar from '../components/ToyFilterBar'
import { TOYS } from '../data/toys'
import type { Toy, ToyFilters } from '../types'

const DEFAULT_TOY_FILTERS: ToyFilters = {
  searchText: '',
  series: 'all',
  category: 'all',
  sortOption: 'featured',
}

function filterAndSortToys(toyList: Toy[], filters: ToyFilters): Toy[] {
  const matchingToys = toyList.filter((toy) => {
    const matchesSearch = toy.name.toLowerCase().includes(filters.searchText.toLowerCase())
    const matchesSeries = filters.series === 'all' || toy.series === filters.series
    const matchesCategory = filters.category === 'all' || toy.category === filters.category
    return matchesSearch && matchesSeries && matchesCategory
  })

  if (filters.sortOption === 'priceLowToHigh') {
    return [...matchingToys].sort((firstToy, secondToy) => firstToy.price - secondToy.price)
  }
  if (filters.sortOption === 'priceHighToLow') {
    return [...matchingToys].sort((firstToy, secondToy) => secondToy.price - firstToy.price)
  }
  if (filters.sortOption === 'topRated') {
    return [...matchingToys].sort((firstToy, secondToy) => secondToy.rating - firstToy.rating)
  }
  return matchingToys
}

function ToyListPage() {
  const [filters, setFilters] = useState<ToyFilters>(DEFAULT_TOY_FILTERS)

  const visibleToys = filterAndSortToys(TOYS, filters)

  return (
    <section className="page_section">
      <div>
        <h1 className="page_title">Shop Toys</h1>
        <p className="muted_text">BFDI plushies and Blox Fruits merch for young collectors.</p>
      </div>

      <ToyFilterBar filters={filters} onFiltersChange={setFilters} />

      <p className="small_muted_text">
        Showing {visibleToys.length} of {TOYS.length} toys
      </p>

      {visibleToys.length === 0 ? (
        <div className="empty_state">
          <p className="empty_state_title">No toys match your filters.</p>
          <Button variant="outline" onClick={() => setFilters(DEFAULT_TOY_FILTERS)}>
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="toy_grid">
          {visibleToys.map((toy) => (
            <ToyCard key={toy.id} toy={toy} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ToyListPage