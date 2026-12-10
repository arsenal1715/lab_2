export default function ItemList({ items }) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
}
