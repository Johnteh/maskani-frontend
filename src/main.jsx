import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import OrganisationProvider from './context/OrganisationProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <OrganisationProvider>
          <App />
          <ToastContainer position="bottom-center" autoClose={5000} theme="dark" />
        </OrganisationProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
