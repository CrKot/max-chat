import { colors } from '../../styles/constants'
import type { Chat } from '../../useChats'
import { AvatarCircle } from './Contact.styles'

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

export function Avatar({ chat, inHeader }: { chat: Chat; inHeader?: boolean }) {
  const initials = chat.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('')
  const color = colors.avatars[Number(chat.id.slice(-2)) % colors.avatars.length]

  return (
    <AvatarCircle avatarColor={color} inHeader={inHeader} aria-hidden="true">
      {initials.toUpperCase() || (chat.phone || chat.id).slice(-2)}
    </AvatarCircle>
  )
}

export function clock(time: number) {
  return new Date(time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
}
