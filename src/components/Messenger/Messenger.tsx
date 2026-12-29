import { useRef, useState } from 'react'
import { ArrowLeft, LogOut, MessagesSquare, Plus, Search, WifiOff } from 'lucide-react'
import type { Credentials } from '../../api'
import { useChats } from '../../useChats'
import type { Chat } from '../../useChats'
import { Avatar, clock, contactTitle } from '../Contact/Contact'
import { ContactInfo } from '../Contact/Contact.styles'
import { Conversation } from '../Conversation/Conversation'
import { NewChat } from '../NewChat/NewChat'
import { Dialog, RoundButton } from '../shared.styles'
import {
  Account, AccountInfo, BackToList, ChatList, ChatMeta, ChatPane, ChatRow, ConfirmLogout,
  CreateChatButton, EmptyList, Layout, ListHeader, LogoutActions, LogoutButton, OfflineBanner,
  SearchField, Sidebar, StartScreen, UnreadCount,
} from './Messenger.styles'

function Logout({ onLogout }: { onLogout: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <LogoutButton aria-label="Выйти" title="Выйти" onClick={() => ref.current?.showModal()}>
        <LogOut size={20} />
      </LogoutButton>
      <Dialog ref={ref} aria-labelledby="logout-title">
        <h2 id="logout-title">Выйти из чата?</h2>
        <p>Переписка и черновики исчезнут из вкладки. Сообщения в MAX сохранятся.</p>
        <LogoutActions>
          <button onClick={() => ref.current?.close()}>Отмена</button>
          <ConfirmLogout onClick={onLogout}>Выйти</ConfirmLogout>
        </LogoutActions>
      </Dialog>
    </>
  )
}

function ChatPreview({ chat }: { chat: Chat }) {
  const last = chat.messages.at(-1)
  return (
    <>
      <Avatar chat={chat} />
      <ContactInfo>
        <strong>{contactTitle(chat)}</strong>
        <span>
          {chat.draft
            ? <><b>Черновик</b> {chat.draft}</>
            : <>{last?.outgoing && 'Вы: '}{last?.text ?? 'Нет сообщений'}</>}
        </span>
      </ContactInfo>
      <ChatMeta>
        {last && <time>{clock(last.time)}</time>}
        {chat.unread > 0 && <UnreadCount>{chat.unread}</UnreadCount>}
      </ChatMeta>
    </>
  )
}

/** На узком экране список и диалог занимают одну область и открываются по очереди. */
export function Messenger({ session, onLogout }: { session: Credentials; onLogout: () => void }) {
  const { chats, active, inboxError, openChat, closeChat, editDraft, send } = useChats(session)
  const [listOnly, setListOnly] = useState(false)
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const phoneQuery = query.replace(/[+()\s-]/g, '')
  const filtered = chats.filter(chat =>
    contactTitle(chat).toLowerCase().includes(query) || (phoneQuery && chat.phone.includes(phoneQuery)),
  )

  function open(id: string, phone: string) {
    setListOnly(false)
    setSearch('')
    openChat(id, phone)
  }

  function showList() {
    closeChat()
    setListOnly(true)
  }

  function startChat() {
    closeChat()
    setListOnly(false)
    document.getElementById('phone')?.focus()
  }

  return (
    <Layout>
      {inboxError && (
        <OfflineBanner role="status">
          <WifiOff size={17} /> {inboxError} Повторяем подключение…
        </OfflineBanner>
      )}
      <Sidebar visibleOnMobile={listOnly}>
        <ListHeader>
          <h1>Чаты</h1>
          <RoundButton title="Новый чат" aria-label="Новый чат" onClick={startChat}>
            <Plus />
          </RoundButton>
        </ListHeader>
        {chats.length > 0 && (
          <SearchField>
            <Search size={18} />
            <input type="search" value={search} placeholder="Найти" aria-label="Найти чат"
              onChange={event => setSearch(event.target.value)} />
          </SearchField>
        )}
        <ChatList aria-label="Чаты">
          {filtered.map(chat => (
            <ChatRow key={chat.id} aria-current={chat.id === active?.id}
              onClick={() => open(chat.id, chat.phone)}>
              <ChatPreview chat={chat} />
            </ChatRow>
          ))}
          {!filtered.length && (
            <EmptyList>
              <MessagesSquare size={40} />
              <p>{chats.length ? 'Чаты не найдены' : 'Здесь появятся ваши чаты'}</p>
              <CreateChatButton onClick={startChat}>Создать чат</CreateChatButton>
            </EmptyList>
          )}
        </ChatList>
        <Account>
          <img src="/max.png" alt="" width="34" height="34" />
          <AccountInfo>
            <strong>GREEN-API</strong>
            <span>Инстанс {session.idInstance}</span>
          </AccountInfo>
          <Logout onLogout={onLogout} />
        </Account>
      </Sidebar>

      <ChatPane visibleOnMobile={!listOnly}>
        {active ? (
          <Conversation chat={active} onBack={showList} onEdit={editDraft} onSend={send} />
        ) : (
          <StartScreen>
            <BackToList onClick={showList}><ArrowLeft size={20} /> Чаты</BackToList>
            <NewChat key={String(listOnly)} session={session} chats={chats} onOpen={open} />
          </StartScreen>
        )}
      </ChatPane>
    </Layout>
  )
}
