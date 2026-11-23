import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import LandingPage from './components/LandingPage'
import { LANDINGS, findLanding } from './landings'

export { LANDINGS }

// Fără slug: pagina principală. Cu slug: pagina dedicată (gaură hotă etc.).
export const render = (slug?: string) => {
  const page = slug ? findLanding(slug) : undefined
  if (slug && !page) throw new Error(`unknown landing page: ${slug}`)
  return renderToString(
    <React.StrictMode>
      {page ? <LandingPage page={page} /> : <App />}
    </React.StrictMode>,
  )
}
