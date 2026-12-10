import ItemList from './ItemList.jsx'

export default function Skills({ items }) {
  return (
    <section id="skills">
      <h2>Навички</h2>
      <ItemList items={items} />
    </section>
  )
}
