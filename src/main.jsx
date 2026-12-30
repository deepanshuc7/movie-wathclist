import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './contexts/AuthContext'
import { MovieProvider } from './contexts/MovieContext'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <MovieProvider>
        <App />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1a1c24',
              color: '#f9f9f9',
              border: '1px solid rgb(255 255 255 / 0.1)',
              borderRadius: '9999px',
              fontSize: '14px',
            },
            error: { duration: 4000 },
          }}
        />
      </MovieProvider>
    </AuthProvider>
  </React.StrictMode>,
)
