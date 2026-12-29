import { useEffect, useEffectEvent, useState } from 'react'
import { deleteNotification, errorText, receiveNotification } from './api'
import type { Credentials, Notification } from './api'

/** Данные одного входящего текста для привязки к личному чату. */
interface Incoming {
  chatId: string
  name: string
  phone: string
  id: string
  time: number
  text: string
}

/** MAX выделяет ссылки и ответы с цитатой в отдельные типы, но у них тоже есть текст. */
function readText({ body }: Notification): Incoming | null {
  const { senderData, messageData } = body
  if (body.typeWebhook !== 'incomingMessageReceived' || senderData?.chatType !== 'user') return null

  let text
  switch (messageData?.typeMessage) {
    case 'textMessage':
      text = messageData.textMessageData?.textMessage
      break
    case 'extendedTextMessage':
    case 'quotedMessage':
      text = messageData.extendedTextMessageData?.text
      break
  }
  if (!text) return null

  return {
    chatId: senderData.chatId,
    name: senderData.senderContactName || senderData.senderName,
    phone: senderData.senderPhoneNumber ? String(senderData.senderPhoneNumber) : '',
    id: body.idMessage,
    time: body.timestamp * 1000,
    text,
  }
}

/** Читает одну очередь на весь сеанс. Смена активного чата не прерывает ожидание ответа. */
export function useInbox(session: Credentials, onMessage: (message: Incoming) => void) {
  const [error, setError] = useState('')
  const deliver = useEffectEvent(onMessage)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    let timer: number

    async function poll() {
      try {
        const notification = await receiveNotification(session, signal)
        if (signal.aborted) return
        if (notification) {
          const message = readText(notification)
          if (message) deliver(message)

          // Пока первое событие в очереди не подтверждено, API возвращает его снова.
          // Подтверждаем и события, которые чат не отображает, например вложения.
          await deleteNotification(session, notification.receiptId, signal)
        }
        setError('')
        if (!signal.aborted) timer = window.setTimeout(poll, 200)
      } catch (error) {
        if (signal.aborted) return
        setError(errorText(error))
        timer = window.setTimeout(poll, 5000)
      }
    }

    timer = window.setTimeout(poll, 0)
    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [session])

  return error
}
