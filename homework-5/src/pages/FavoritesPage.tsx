import type { Product } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface FavoritesPageProps {
  products: Product[]
  isLoading: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  isLoading,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Избранное</h1>
      <RequestState
        isLoading={isLoading}
        error={null}
        isEmpty={!isLoading && favoriteProducts.length === 0}
        emptyText="В избранном пока ничего нет"
      />
      {!isLoading && favoriteProducts.length > 0 && (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}