import ItemList from './ItemList.jsx'

export default function Skills({ items }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" id="skills">
      <h2 className="mb-3 text-xl font-semibold tracking-tight">Навички</h2>
      <ItemList items={items} />
    </section>
  )
}
