interface RequestStateProps {
  isLoading: boolean
  error: string | null
  isEmpty: boolean
  emptyText?: string
}

export default function RequestState({
  isLoading,
  error,
  isEmpty,
  emptyText = 'Ничего не найдено',
}: RequestStateProps) {
  if (isLoading) {
    return <p className="py-8 text-center text-slate-600">Загрузка товаров...</p>
  }

  if (error) {
    return <p className="py-8 text-center text-red-600">{error}</p>
  }

  if (isEmpty) {
    return <p className="py-8 text-center text-slate-600">{emptyText}</p>
  }

  return null
}