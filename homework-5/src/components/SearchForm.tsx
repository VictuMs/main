import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmed = value.trim()

    if (trimmed.length === 0) {
      setError('Введите название товара')
      return
    }

    if (trimmed.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor="search-input" className="mb-1 block text-sm font-medium text-slate-700">
          Поиск по названию
        </label>
        <input
          id="search-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Введите название товара"
          className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500"
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
      <button
        type="submit"
        className="mt-0 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 sm:mt-6"
      >
        Найти
      </button>
    </form>
  )
}