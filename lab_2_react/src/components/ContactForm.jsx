import { useEffect, useRef, useState } from 'react'

export default function ContactForm({ endpoint, hasSeenForm, rememberForm }) {
  const [isOpen, setIsOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const ref = useRef(null)
  useEffect(() => {
    if (hasSeenForm()) return
    const timer = setTimeout(() => { rememberForm(); setIsOpen(true) }, 60000)
    return () => clearTimeout(timer)
  }, [hasSeenForm, rememberForm])
  useEffect(() => {
    const dialog = ref.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])
  function submit(event) {
    if (endpoint) return
    event.preventDefault()
    setNotice('Форму ще не підключено до Formspree. Повідомлення не надіслано.')
  }
  const input = 'mt-1 w-full rounded-md border border-slate-400 bg-white p-2 text-slate-950'
  return (
    <dialog ref={ref} onClose={() => setIsOpen(false)} aria-labelledby="contact-title" className="m-auto w-[min(94vw,30rem)] rounded-2xl border border-slate-400 bg-white p-6 text-slate-900 backdrop:bg-slate-950/65">
      <h2 id="contact-title" className="mb-4 text-xl font-semibold">Зворотний зв’язок</h2>
      <form action={endpoint || undefined} method="post" onSubmit={submit} className="grid gap-3">
        <label>Ім’я<input name="name" required maxLength={100} autoComplete="name" className={input} /></label>
        <label>Email<input type="email" name="email" required maxLength={254} autoComplete="email" className={input} /></label>
        <label>Телефон<input type="tel" name="phone" required maxLength={35} autoComplete="tel" className={input} /></label>
        <label>Повідомлення<textarea name="message" required maxLength={2000} rows={4} className={input} /></label>
        <div className="flex gap-2"><button type="submit" className="rounded-md bg-sky-800 px-4 py-2 text-white">Надіслати</button><button type="button" className="rounded-md border border-slate-400 px-4 py-2" onClick={() => setIsOpen(false)}>Закрити</button></div>
        <p role="status">{notice}</p>
      </form>
    </dialog>
  )
}
