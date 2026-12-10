import { Fragment } from 'react'

export default function Header({ name, subtitle, navigation }) {
  return (
    <header id="top">
      <h1>{name}</h1>
      <p>{subtitle}</p>
      <nav aria-label="Розділи резюме">
        {navigation.map(({ id, label }, index) => (
          <Fragment key={id}>
            {index > 0 && ' | '}
            <a href={'#' + id}>{label}</a>
          </Fragment>
        ))}
      </nav>
    </header>
  )
}
