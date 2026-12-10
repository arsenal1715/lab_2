import { useEffect, useState } from 'react'

export default function Reviews({ getReviews }) {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('Завантаження…')
  useEffect(() => {
    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(10000)])
    getReviews(signal).then(next => {
      if (controller.signal.aborted) return
      setItems(next)
      setStatus(next.length ? '' : 'Немає відгуків.')
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('Не вдалося отримати відгуки. Спробуй перезавантажити сторінку.')
    })
    return () => controller.abort()
  }, [getReviews])
  return (
    <section className="col-span-full rounded-2xl border border-slate-400/50 bg-slate-200/45 p-6">
      <h2 className="text-xl font-semibold">Відгуки</h2>
      <p className="my-2">Навчальні дані JSONPlaceholder, не реальні рекомендації.</p>
      <p role="status">{status}</p>
      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {items.map(item => <li key={item.id} className="rounded-lg border border-slate-400/50 p-3 wrap-break-word">
          <strong>{item.name}</strong><p className="mt-2">{item.body}</p>
        </li>)}
      </ul>
    </section>
  )
}
