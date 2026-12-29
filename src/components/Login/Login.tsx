import { useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { CircleHelp, Eye, EyeOff, Hash, KeyRound, X } from 'lucide-react'
import { connect, errorText } from '../../api'
import type { Credentials } from '../../api'
import { Field, Fields, Panel, PrimaryButton } from '../form.styles'
import { Dialog, ErrorMessage, IconButton } from '../shared.styles'
import { CloseButton, ConsoleLink, HelpButton, Landing, Logo } from './Login.styles'

function LoginHelp() {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <HelpButton type="button" onClick={() => dialog.current?.showModal()}>
        <CircleHelp size={18} /> Где найти данные?
      </HelpButton>
      <Dialog ref={dialog} aria-labelledby="help-title">
        <CloseButton aria-label="Закрыть" onClick={() => dialog.current?.close()}>
          <X size={21} />
        </CloseButton>
        <h2 id="help-title">Данные GREEN-API</h2>
        <ol>
          <li>Откройте личный кабинет GREEN-API и выберите отдельный инстанс MAX.</li>
          <li>Авторизуйте MAX и включите уведомления о входящих сообщениях. Оставьте поле Webhook URL пустым.</li>
          <li>Скопируйте <b>idInstance</b> и <b>apiTokenInstance</b> из карточки инстанса.</li>
        </ol>
        <p>Чат забирает уведомления из очереди инстанса. После выхода или перезагрузки страницы данные входа и переписка исчезнут из вкладки.</p>
        <ConsoleLink href="https://console.green-api.com/" target="_blank" rel="noreferrer">
          Открыть GREEN-API
        </ConsoleLink>
      </Dialog>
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
    <Landing>
      <Panel>
        <Logo src="/max.png" alt="" width="76" height="76" />
        <h1>Вход в MAX</h1>
        <p>Введите данные инстанса GREEN-API</p>
        <Fields onSubmit={submit} autoComplete="off" onInput={() => setError('')}>
          <div>
            <label htmlFor="instance">ID инстанса</label>
            <Field>
              <Hash size={20} />
              <input id="instance" name="idInstance" placeholder="idInstance" inputMode="numeric"
                required readOnly={busy} spellCheck={false} />
            </Field>
          </div>
          <div>
            <label htmlFor="token">Токен инстанса</label>
            <Field>
              <KeyRound size={20} />
              <input id="token" name="apiTokenInstance" placeholder="apiTokenInstance"
                type={visible ? 'text' : 'password'} required readOnly={busy} spellCheck={false} />
              <IconButton type="button" aria-label={visible ? 'Скрыть токен' : 'Показать токен'}
                onClick={() => setVisible(!visible)}>
                {visible ? <EyeOff size={20} /> : <Eye size={20} />}
              </IconButton>
            </Field>
          </div>
          {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
          <PrimaryButton type="submit" disabled={busy}>
            {busy ? 'Проверяем данные…' : 'Войти'}
          </PrimaryButton>
        </Fields>
        <LoginHelp />
      </Panel>
    </Landing>
  )
}
