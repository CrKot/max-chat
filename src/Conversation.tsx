import { Fragment, useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ArrowUp, Check, LoaderCircle, MessageCircle } from 'lucide-react'
import type { Chat } from './useChats'
import { Avatar, clock, contactTitle, formatPhone } from './Contact'

/** Обработчики работают только с открытым диалогом. */
interface ConversationProps {
  chat: Chat
  onBack: () => void
  onEdit: (text: string) => void
  onSend: () => void
}

function dayLabel(time: number) {
  const date = new Date(time)
  if (date.toDateString() === new Date().toDateString()) return 'Сегодня'
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
}

/** Отображает историю активного диалога и позволяет набирать многострочный текст. */
export function Conversation({ chat, onBack, onEdit, onSend }: ConversationProps) {
  const history = useRef<HTMLDivElement>(null)
  const editor = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const element = history.current
    if (element) element.scrollTop = 0
  }, [chat.id, chat.messages.length])

  useLayoutEffect(() => {
    const input = editor.current
    if (!input) return
    input.style.height = 'auto'
    input.style.height = `${input.scrollHeight}px`
  }, [chat.draft])

  function submit() {
    editor.current?.focus()
    onSend()
  }

  return (
    <>
      <header className="conversation-head">
        <button className="icon mobile" aria-label="К чатам" onClick={onBack}><ArrowLeft /></button>
        <Avatar chat={chat} />
        <div className="contact">
          <strong>{contactTitle(chat)}</strong>
          <span>{chat.name && chat.phone ? formatPhone(chat.phone) : 'Личный чат'}</span>
        </div>
      </header>

      <div className="history" role="log" aria-label="Переписка" ref={history}>
        {chat.messages.length === 0 && (
          <div className="empty-chat">
            <MessageCircle size={38} />
            <strong>Сообщений пока нет</strong>
            <p>Напишите первое сообщение</p>
          </div>
        )}
        <div className="thread">
          {chat.messages.map((message, index) => {
            const day = dayLabel(message.time)
            const showDay = !index || day !== dayLabel(chat.messages[index - 1].time)
            return (
              <Fragment key={message.id}>
                {showDay && <span className="day">{day}</span>}
                <div className={message.outgoing ? 'bubble outgoing' : 'bubble'}>
                  <span>{message.text}</span>
                  <span className="stamp">
                    <time dateTime={new Date(message.time).toISOString()}>{clock(message.time)}</time>
                    {message.outgoing && (
                      <Check size={15} aria-label="Принято GREEN-API" />
                    )}
                  </span>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>

      <div className="composer-wrap">
        {chat.error && <p className="send-error error" role="alert">{chat.error}</p>}
        <div className="composer">
          <textarea
            ref={editor}
            aria-label="Сообщение"
            placeholder="Сообщение"
            value={chat.draft}
            maxLength={4000}
            rows={1}
            readOnly={chat.sending}
            onChange={event => onEdit(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault()
                submit()
              }
            }}
          />
          <button className="icon round" disabled={!chat.draft.trim() || chat.sending}
            aria-label="Отправить" onClick={submit}>
            {chat.sending ? <LoaderCircle className="spinner" size={20} /> : <ArrowUp size={23} />}
          </button>
        </div>
      </div>
    </>
  )
}
