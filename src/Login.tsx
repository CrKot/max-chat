import { useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { CircleHelp, Eye, EyeOff, Hash, KeyRound, X } from 'lucide-react'
import { connect, errorText } from './api'
import type { Credentials } from './api'

function LoginHelp() {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button className="help-link" type="button" onClick={() => dialog.current?.showModal()}>
        <CircleHelp size={18} /> Где найти данные?
      </button>
      <dialog ref={dialog} className="dialog" aria-labelledby="help-title">
        <button className="icon close" aria-label="Закрыть" onClick={() => dialog.current?.close()}>
          <X size={21} />
        </button>
        <h2 id="help-title">Данные GREEN-API</h2>
        <ol>
          <li>Откройте личный кабинет GREEN-API и выберите отдельный инстанс MAX.</li>
          <li>Авторизуйте MAX и включите уведомления о входящих сообщениях. Оставьте поле Webhook URL пустым.</li>
          <li>Скопируйте <b>idInstance</b> и <b>apiTokenInstance</b> из карточки инстанса.</li>
        </ol>
        <p>Чат забирает уведомления из очереди инстанса. После выхода или перезагрузки страницы данные входа и переписка исчезнут из вкладки.</p>
        <a className="primary" href="https://console.green-api.com/" target="_blank" rel="noreferrer">
          Открыть GREEN-API
        </a>
      </dialog>
    </>
  )
}

/** Показывает чат только после проверки учётных данных и настройки входящих сообщений. */
export function Login({ onLogin }: { onLogin: (session: Credentials) => void }) {
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  /** Отсекает ошибки формата до отправки реквизитов в GREEN-API. */
  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const idInstance = String(data.get('idInstance')).trim()
    const apiTokenInstance = String(data.get('apiTokenInstance')).trim()

    if (!/^\d+$/.test(idInstance) || !/^[\w-]+$/.test(apiTokenInstance)) {
      setError('Проверьте ID и токен инстанса. ID должен состоять из цифр.')
      return
    }

    setBusy(true)
    setError('')
    try {
      const session = { idInstance, apiTokenInstance }
      await connect(session)
      onLogin(session)
    } catch (error) {
      setError(errorText(error))
      setBusy(false)
    }
  }

  return (
    <main className="wallpaper landing">
      <section className="panel login">
        <img src="/max.png" alt="" width="76" height="76" />
        <h1>Вход в MAX</h1>
        <p>Введите данные инстанса GREEN-API</p>
        <form className="fields" onSubmit={submit} autoComplete="off" onInput={() => setError('')}>
          <div>
            <label htmlFor="instance">ID инстанса</label>
            <div className="field">
              <Hash size={20} />
              <input id="instance" name="idInstance" placeholder="idInstance" inputMode="numeric"
                required readOnly={busy} spellCheck={false} />
            </div>
          </div>
          <div>
            <label htmlFor="token">Токен инстанса</label>
            <div className="field">
              <KeyRound size={20} />
              <input id="token" name="apiTokenInstance" placeholder="apiTokenInstance"
                type={visible ? 'text' : 'password'} required readOnly={busy} spellCheck={false} />
              <button type="button" className="icon" aria-label={visible ? 'Скрыть токен' : 'Показать токен'}
                onClick={() => setVisible(!visible)}>
                {visible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="primary" disabled={busy}>
            {busy ? 'Проверяем данные…' : 'Войти'}
          </button>
        </form>
        <LoginHelp />
      </section>
    </main>
  )
}
