import { Fragment } from 'react'

export default function Header({ name, subtitle, navigation, theme, toggleTheme }) {
  return (
    <header id="top" className="mx-auto max-w-5xl rounded-3xl bg-slate-900 px-6 py-8 text-white shadow-lg sm:px-10">
      <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{name}</h1>
      <p className="mt-3 text-slate-300">{subtitle}</p>
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Розділи резюме">
        {navigation.map(({ id, label }) => (
          <Fragment key={id}>
            <a className="rounded-full border border-slate-500 px-3 py-1 text-sm hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-amber-300" href={'#' + id}>{label}</a>
          </Fragment>
        ))}
        <button type="button" aria-pressed={theme === "dark"} onClick={toggleTheme} className="rounded-full border border-slate-500 px-3 py-1 text-sm hover:bg-sky-900 focus-visible:outline-2">Змінити тему</button>
      </nav>
    </header>
  )
}
