import { Link } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="text-lg font-bold text-slate-900">
          Каталог
        </Link>
        <Link to="/favorites" className="text-slate-700 hover:text-blue-600">
          Избранное ({favoritesCount})
        </Link>
      </nav>
    </header>
  )
}