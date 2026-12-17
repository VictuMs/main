import { useMemo, useState } from 'react'
import type { Product } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface CatalogPageProps {
  products: Product[]
  isLoading: boolean
  error: string | null
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query) return products
    const normalized = query.toLowerCase()
    return products.filter((product) => product.title.toLowerCase().includes(normalized))
  }, [products, query])

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      <RequestState
        isLoading={isLoading}
        error={error}
        isEmpty={!isLoading && !error && filtered.length === 0}
      />
      {!isLoading && !error && filtered.length > 0 && (
        <ProductList
          products={filtered}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}