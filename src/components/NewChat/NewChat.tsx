import { useEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { MessageCirclePlus, Phone } from 'lucide-react'
import { errorText, findChat } from '../../api'
import type { Credentials } from '../../api'
import type { Chat } from '../../useChats'
import { Field, Fields, PrimaryButton } from '../form.styles'
import { ErrorMessage } from '../shared.styles'
import { NewChatIcon, NewChatPanel } from './NewChat.styles'

/** Для уже открытого диалога повторный поиск в MAX не нужен. */
interface NewChatProps {
  session: Credentials
  chats: Chat[]
  onOpen: (id: string, phone: string) => void
}

/** Принимает номера РФ и Беларуси с пробелами, дефисами и скобками. */
export function NewChat({ session, chats, onOpen }: NewChatProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const lookup = useRef<AbortController | null>(null)

  useEffect(() => () => lookup.current?.abort(), [])

  /** Открывает найденный чат, пока пользователь остаётся на экране создания. */
  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('phone')
    const number = String(value).replace(/[\s()-]/g, '')
    // Восьмёрка заменяет код РФ только во внутреннем формате, без плюса.
    const phone = number.replace(/^8(?=\d{10}$)/, '7').replace(/^\+/, '')
    if (!/^(7\d{10}|375\d{9})$/.test(phone)) {
      setError('Введите номер в формате +7 999 123-45-67 или +375 29 123-45-67.')
      return
    }

    const existing = chats.find(chat => chat.phone === phone)
    if (existing) return onOpen(existing.id, phone)

    setError('')
    setBusy(true)
    const controller = new AbortController()
    lookup.current = controller
    try {
      const id = await findChat(session, phone, controller.signal)
      if (!controller.signal.aborted) onOpen(id, phone)
    } catch (error) {
      if (controller.signal.aborted) return
      setError(errorText(error))
      setBusy(false)
    }
  }

  return (
    <NewChatPanel>
      <NewChatIcon><MessageCirclePlus size={36} /></NewChatIcon>
      <h2>Новый чат</h2>
      <p>Введите номер получателя в MAX</p>
      <Fields onSubmit={submit} onInput={() => setError('')}>
        <div>
          <label htmlFor="phone">Номер телефона</label>
          <Field>
            <Phone size={19} />
            <input id="phone" name="phone" type="tel" placeholder="+7 999 123-45-67"
              required autoComplete="off" readOnly={busy} />
          </Field>
        </div>
        {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
        <PrimaryButton type="submit" disabled={busy}>
          {busy ? 'Ищем в MAX…' : 'Создать чат'}
        </PrimaryButton>
      </Fields>
    </NewChatPanel>
  )
}
