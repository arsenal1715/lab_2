export default function ItemList({ items }) {
  return <ul className="list-disc space-y-1 pl-5 text-slate-700">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
