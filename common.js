export const REVIEWS_URL = 'https://jsonplaceholder.typicode.com/posts/8/comments'
export const BROWSER_KEY = 'lab4-browser-info'
export const FORM_SEEN_KEY = 'lab4-form-seen'

export function getTheme(hour = new Date().getHours()) {
  return hour >= 7 && hour < 21 ? 'light' : 'dark'
}

export function readBrowserInfo() {
  const n = navigator
  const values = {
    'User agent': n.userAgent,
    'Платформа': n.userAgentData?.platform || n.platform,
    'Мова': n.language,
    'Доступні мови': n.languages?.join(', '),
    'Браузери та версії': n.userAgentData?.brands?.map(({ brand, version }) => brand + ' ' + version).join(', '),
    'Мобільний пристрій': n.userAgentData?.mobile === undefined ? '' : n.userAgentData.mobile ? 'Так' : 'Ні',
    'Логічні ядра': n.hardwareConcurrency,
    'Оперативна пам’ять, ГБ (оцінка)': n.deviceMemory,
    'Розмір екрана': screen.width + ' × ' + screen.height,
    'Часовий пояс': Intl.DateTimeFormat().resolvedOptions().timeZone,
    'Cookies дозволені': n.cookieEnabled ? 'Так' : 'Ні',
    'З’єднання': n.onLine ? 'Є' : 'Немає',
  }
  const record = Object.fromEntries(Object.entries(values).filter(([, value]) => value !== undefined && value !== ''))
  try {
    localStorage.setItem(BROWSER_KEY, JSON.stringify(record))
    return JSON.parse(localStorage.getItem(BROWSER_KEY))
  } catch {
    return record
  }
}

export function hasSeenForm() {
  try { return sessionStorage.getItem(FORM_SEEN_KEY) === '1' } catch { return false }
}

export function rememberForm() {
  try { sessionStorage.setItem(FORM_SEEN_KEY, '1') } catch { /* Storage can be unavailable. */ }
}

export async function getReviews(signal) {
  const response = await fetch(REVIEWS_URL, { signal })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  const reviews = await response.json()
  if (!Array.isArray(reviews)) throw new Error('Некоректні дані')
  return reviews.filter(item => typeof item?.name === 'string' && typeof item.body === 'string')
}
