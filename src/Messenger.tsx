import { useRef, useState } from 'react'
import { ArrowLeft, LogOut, MessagesSquare, Plus, Search, WifiOff } from 'lucide-react'
import type { Credentials } from './api'
import { useChats } from './useChats'
import type { Chat } from './useChats'
import { Avatar, clock, contactTitle } from './Contact'
import { NewChat } from './NewChat'
import { Conversation } from './Conversation'

function Logout({ onLogout }: { onLogout: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button className="icon" aria-label="Выйти" title="Выйти" onClick={() => ref.current?.showModal()}>
        <LogOut size={20} />
      </button>
      <dialog className="dialog" ref={ref} aria-labelledby="logout-title">
        <h2 id="logout-title">Выйти из чата?</h2>
        <p>Переписка и черновики исчезнут из вкладки. Сообщения в MAX сохранятся.</p>
        <div className="actions">
          <button onClick={() => ref.current?.close()}>Отмена</button>
          <button className="error" onClick={onLogout}>Выйти</button>
        </div>
      </dialog>
    </>
  )
}

function ChatPreview({ chat }: { chat: Chat }) {
  const last = chat.messages.at(-1)
  return (
    <>
      <Avatar chat={chat} />
      <div className="contact">
        <strong>{contactTitle(chat)}</strong>
        <span>
          {chat.draft
            ? <><b>Черновик</b> {chat.draft}</>
            : <>{last?.outgoing && 'Вы: '}{last?.text ?? 'Нет сообщений'}</>}
        </span>
      </div>
      <div className="meta">
        {last && <time>{clock(last.time)}</time>}
        {chat.unread > 0 && <span className="unread">{chat.unread}</span>}
      </div>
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
    <main className={listOnly ? 'messenger list-only' : 'messenger'}>
      {inboxError && (
        <div className="offline" role="status">
          <WifiOff size={17} /> {inboxError} Повторяем подключение…
        </div>
      )}
      <aside className="sidebar">
        <header className="list-head">
          <h1>Чаты</h1>
          <button className="icon round" title="Новый чат" aria-label="Новый чат" onClick={startChat}>
            <Plus />
          </button>
        </header>
        {chats.length > 0 && (
          <div className="search">
            <Search size={18} />
            <input type="search" value={search} placeholder="Найти" aria-label="Найти чат"
              onChange={event => setSearch(event.target.value)} />
          </div>
        )}
        <nav className="chat-list" aria-label="Чаты">
          {filtered.map(chat => (
            <button key={chat.id} className="row" aria-current={chat.id === active?.id}
              onClick={() => open(chat.id, chat.phone)}>
              <ChatPreview chat={chat} />
            </button>
          ))}
          {!filtered.length && (
            <div className="empty-list">
              <MessagesSquare size={40} />
              <p>{chats.length ? 'Чаты не найдены' : 'Здесь появятся ваши чаты'}</p>
              <button className="mobile help-link" onClick={startChat}>Создать чат</button>
            </div>
          )}
        </nav>
        <footer className="account">
          <img src="/max.png" alt="" width="34" height="34" />
          <div className="contact">
            <strong>GREEN-API</strong>
            <span>Инстанс {session.idInstance}</span>
          </div>
          <Logout onLogout={onLogout} />
        </footer>
      </aside>

      <section className="wallpaper conversation">
        {active ? (
          <Conversation chat={active} onBack={showList} onEdit={editDraft} onSend={send} />
        ) : (
          <div className="start">
            <button className="mobile back" onClick={showList}><ArrowLeft size={20} /> Чаты</button>
            <NewChat key={String(listOnly)} session={session} chats={chats} onOpen={open} />
          </div>
        )}
      </section>
    </main>
  )
}
