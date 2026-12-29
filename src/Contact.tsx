import type { Chat } from './useChats'

/** MAX может скрыть номер отправителя. Тогда показываем имя или идентификатор чата. */
export function contactTitle(chat: Chat) {
  return chat.name || formatPhone(chat.phone) || `MAX ID ${chat.id}`
}

export function formatPhone(phone: string) {
  if (!phone) return ''
  return ('+' + phone)
    .replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/, '+7 $1 $2-$3-$4')
    .replace(/^\+375(\d{2})(\d{3})(\d{2})(\d{2})$/, '+375 $1 $2-$3-$4')
}

const colors = ['#7a7be8', '#499eed', '#eb9066', '#47bba0', '#bb7cdb', '#eb7295']

export function Avatar({ chat }: { chat: Chat }) {
  const initials = chat.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('')
  const color = colors[Number(chat.id.slice(-2)) % colors.length]

  return (
    <span className="avatar" style={{ backgroundColor: color }} aria-hidden="true">
      {initials.toUpperCase() || (chat.phone || chat.id).slice(-2)}
    </span>
  )
}

export function clock(time: number) {
  return new Date(time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
}
