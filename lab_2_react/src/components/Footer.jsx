import { Fragment, useEffect, useState } from 'react'
export default function Footer({ readBrowserInfo }) {
  const [info, setInfo] = useState({})
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (active) setInfo(readBrowserInfo())
    })
    return () => { active = false }
  }, [readBrowserInfo])
  return (
    <footer className="mx-auto max-w-5xl border-t border-slate-300 py-4 text-sm">
      <p><a className="text-sky-800 underline hover:text-sky-600" href="#top" id="back-link">На початок сторінки</a></p>
      <details className="mt-3 wrap-break-word">
        <summary>Дані браузера (збережено лише на цьому пристрої)</summary>
        <dl>{Object.entries(info).map(([key, value]) => <Fragment key={key}><dt className="mt-2 font-semibold">{key}</dt><dd>{String(value)}</dd></Fragment>)}</dl>
      </details>
      <p className="mt-3">Опубліковано через GitHub Pages</p>
    </footer>
  )
}
