import { useState } from 'react'
import { errorText, sendMessage } from './api'
import type { Credentials } from './api'
import { useInbox } from './useInbox'

/** Сообщение в истории вкладки. Время хранится в миллисекундах. */
interface Message {
  id: string
  time: number
  text: string
  outgoing: boolean
}

/** Диалог MAX с локальным черновиком и состоянием отправки, независимыми от других чатов. */
export interface Chat {
  id: string
  name: string
  phone: string
  messages: Message[]
  unread: number
  draft: string
  sending: boolean
  error: string
}

function newChat(id: string, phone: string): Chat {
  return { id, phone, name: '', messages: [], unread: 0, draft: '', sending: false, error: '' }
}

/** Добавляет сообщение в историю и поднимает диалог в списке чатов. */
function addMessage(chats: Chat[], chat: Chat, message: Message, position = chat.messages.length) {
  const messages = chat.messages.slice()
  messages.splice(position, 0, message)
  const updated = { ...chat, messages }
  return [updated, ...chats.filter(item => item.id !== chat.id)]
}

/** Ведёт историю сеанса. Входящие и исходящие привязаны к chatId даже при смене диалога. */
export function useChats(session: Credentials) {
  const [chats, setChats] = useState<Chat[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = chats.find(chat => chat.id === activeId)

  const inboxError = useInbox(session, ({ chatId, name, phone, id, text, time }) => {
    setChats(list => {
      const current = list.find(chat => chat.id === chatId) ?? newChat(chatId, phone)
      // При потере подтверждения одна и та же запись может прийти повторно.
      if (current.messages.some(message => message.id === id)) return list
      const chat = {
        ...current,
        name: name || current.name,
        phone: phone || current.phone,
        unread: chatId === activeId ? 0 : current.unread + 1,
      }
      return addMessage(list, chat, { id, text, time, outgoing: false })
    })
  })

  function update(id: string, changes: Partial<Chat>) {
    setChats(list => list.map(chat => chat.id === id ? { ...chat, ...changes } : chat))
  }

  function openChat(id: string, phone: string) {
    setChats(list => {
      const exists = list.some(chat => chat.id === id)
      if (!exists) return [newChat(id, phone), ...list]
      return list.map(chat => chat.id === id ? { ...chat, phone, unread: 0 } : chat)
    })
    setActiveId(id)
  }

  function editDraft(text: string) {
    if (active) update(active.id, { draft: text, error: '' })
  }

  /** До ответа API оставляем черновик в исходном чате, включая случай потери связи. */
  async function send() {
    if (!active || active.sending || !active.draft.trim()) return

    const chatId = active.id
    const text = active.draft.trim()
    // Ответ из очереди может прийти раньше, чем завершится запрос SendMessage.
    const position = active.messages.length
    const time = Date.now()
    update(chatId, { sending: true, error: '' })
    try {
      const id = await sendMessage(session, chatId, text)
      setChats(list => {
        const chat = list.find(item => item.id === chatId)!
        const sent = { ...chat, sending: false, draft: '' }
        return addMessage(list, sent, { id, time, text, outgoing: true }, position)
      })
    } catch (error) {
      update(chatId, { sending: false, error: errorText(error) })
    }
  }

  return { chats, active, inboxError, openChat, closeChat: () => setActiveId(null), editDraft, send }
}
