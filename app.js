import { FORM_ENDPOINT } from './config.js'
import { getTheme, readBrowserInfo, getReviews, hasSeenForm, rememberForm } from './common.js'

const root = document.documentElement
let manual = false
function applyTheme(theme) {
  root.dataset.theme = theme
  document.querySelector('#toggle-theme').setAttribute('aria-pressed', String(theme === 'dark'))
}
applyTheme(getTheme())
setInterval(() => { if (!manual) applyTheme(getTheme()) }, 1000)
document.querySelector('#toggle-theme').addEventListener('click', () => {
  manual = true
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark')
})

const info = document.querySelector('#browser-info')
for (const [label, value] of Object.entries(readBrowserInfo())) {
  const term = document.createElement('dt')
  const desc = document.createElement('dd')
  term.textContent = label
  desc.textContent = String(value)
  info.append(term, desc)
}

const list = document.querySelector('#reviews')
const reviewStatus = document.querySelector('#reviews-status')
getReviews(AbortSignal.timeout(10000)).then(items => {
  reviewStatus.textContent = items.length ? '' : 'Немає відгуків.'
  for (const item of items) {
    const li = document.createElement('li')
    const title = document.createElement('strong')
    const body = document.createElement('p')
    title.textContent = item.name
    body.textContent = item.body
    li.append(title, body)
    list.append(li)
  }
}).catch(() => { reviewStatus.textContent = 'Не вдалося отримати відгуки. Спробуй перезавантажити сторінку.' })

const dialog = document.querySelector('#contact')
const form = document.querySelector('#contact-form')
const status = document.querySelector('#contact-status')
if (FORM_ENDPOINT) form.action = FORM_ENDPOINT
if (!hasSeenForm()) setTimeout(() => {
  rememberForm()
  dialog.showModal()
}, 60000)
document.querySelector('#close-contact').addEventListener('click', () => dialog.close())
form.addEventListener('submit', event => {
  if (FORM_ENDPOINT) return
  event.preventDefault()
  status.textContent = 'Форму ще не підключено до Formspree. Повідомлення не надіслано.'
})
