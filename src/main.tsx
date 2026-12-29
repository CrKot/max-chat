import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Global } from '@emotion/react'
import type { Credentials } from './api'
import { Login } from './components/Login/Login'
import { Messenger } from './components/Messenger/Messenger'
import { globalStyles } from './GlobalStyles'
import '@fontsource-variable/inter'

function App() {
  const [session, setSession] = useState<Credentials | null>(null)

  return session
    ? <Messenger session={session} onLogout={() => setSession(null)} />
    : <Login onLogin={setSession} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Global styles={globalStyles} />
    <App />
  </StrictMode>,
)
