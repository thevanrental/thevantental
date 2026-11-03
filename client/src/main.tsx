import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import i18n from './i18n'
import './index.css'

const root = document.getElementById('root')!

function SavedLanguageLoader() {
  React.useEffect(() => {
    const savedLang = localStorage.getItem('lang')
    if (savedLang && savedLang !== 'en') void i18n.changeLanguage(savedLang)
  }, [])

  return null
}

ReactDOM.hydrateRoot(
  root,
  <React.StrictMode>
    <BrowserRouter>
      <SavedLanguageLoader />
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
