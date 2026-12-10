export default function Education({ university, url }) {
  return (
    <section id="education">
      <h2>Освіта</h2>
      <p><a href={url}>{university}</a>.</p>
    </section>
  )
}
