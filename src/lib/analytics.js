// Google Analytics 4 (gtag.js).
// Turned on by setting `analyticsId` in src/data/content.js (or VITE_GA_ID at build time).
// Nothing loads while the ID is empty, and local development is never tracked.
import { profile } from '../data/content.js'

const id = (import.meta.env.VITE_GA_ID || profile.analyticsId || '').trim()
const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)
export const analyticsEnabled = /^G-[A-Z0-9]+$/i.test(id) && !isLocal

let started = false

/** Load gtag.js once. Page views (including route changes in this single-page app)
 *  are recorded by GA4's enhanced measurement, which is on by default. */
export function initAnalytics() {
  if (!analyticsEnabled || started) return
  started = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)
}

/** Record a custom event, e.g. track('contact_click', { method: 'email' }). Safe to call anytime. */
export function track(name, params = {}) {
  if (analyticsEnabled && typeof window.gtag === 'function') window.gtag('event', name, params)
}
