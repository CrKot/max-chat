import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Credentials } from './api'
import { Login } from './Login'
import { Messenger } from './Messenger'
import '@fontsource-variable/inter'
import './styles.css'
import './chat.css'

function App() {
  const [session, setSession] = useState<Credentials | null>(null)

  return session
    ? <Messenger session={session} onLogout={() => setSession(null)} />
    : <Login onLogin={setSession} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
