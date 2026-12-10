export default function Education({ university, url }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" id="education">
      <h2 className="mb-3 text-xl font-semibold tracking-tight">Освіта</h2>
      <p><a className="text-sky-800 underline hover:text-sky-600 focus-visible:outline-2" href={url}>{university}</a>.</p>
    </section>
  )
}
