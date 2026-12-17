import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold">Товар не найден</h1>
        <p className="mt-2 text-slate-600">Такого товара нет в загруженном каталоге.</p>
        <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="rounded border border-slate-200 bg-white p-6">
      <Link to="/" className="text-sm text-blue-600 hover:underline">
        ← В каталог
      </Link>
      <h1 className="mt-3 text-2xl font-bold">{product.title}</h1>
      <p className="mt-2 text-slate-500">{product.category}</p>
      <p className="mt-4 text-xl font-semibold">{product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className={`mt-6 rounded px-4 py-2 text-sm font-medium ${
          isFavorite
            ? 'bg-amber-500 text-white hover:bg-amber-600'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }`}
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </section>
  )
}