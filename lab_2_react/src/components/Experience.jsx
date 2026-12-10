import ItemList from './ItemList.jsx'

export default function Experience({ items }) {
  return (
    <section id="experience">
      <h2>Досвід</h2>
      <ItemList items={items} />
    </section>
  )
}
