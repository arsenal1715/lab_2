import ItemList from './ItemList.jsx'

export default function Experience({ items }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2" id="experience">
      <h2 className="mb-3 text-xl font-semibold tracking-tight">Досвід</h2>
      <ItemList items={items} />
    </section>
  )
}
