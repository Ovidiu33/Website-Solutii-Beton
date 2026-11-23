import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import LandingPage from './components/LandingPage'
import { findLanding } from './landings'
import './index.css'

// /gaura-hota-suceava/ → pagina dedicată; orice altceva → pagina principală
// (caută slug-ul în orice segment, ca pagina să meargă și dintr-un folder de previzualizare)
const page = window.location.pathname.split('/').map(findLanding).find(Boolean)

const root = document.getElementById('root')!
const app = (
  <React.StrictMode>
    {page ? <LandingPage page={page} /> : <App />}
  </React.StrictMode>
)

if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
