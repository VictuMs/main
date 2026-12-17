import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded border border-slate-200 bg-white p-6 text-center">
      <h1 className="text-2xl font-bold">Маршрут не найден</h1>
      <p className="mt-2 text-slate-600">Такой страницы не существует.</p>
      <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline">
        Перейти в каталог
      </Link>
    </section>
  )
}