import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <Link
          to={`/products/${product.id}`}
          className="text-lg font-semibold text-slate-900 hover:text-blue-600"
        >
          {product.title}
        </Link>
        <p className="mt-1 text-sm text-slate-500">{product.category}</p>
        <p className="mt-2 text-base font-medium text-slate-800">{product.price}</p>
      </div>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className={`mt-4 rounded px-3 py-1.5 text-sm font-medium ${
          isFavorite
            ? 'bg-amber-500 text-white hover:bg-amber-600'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }`}
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  )
}