/** Реквизиты инстанса MAX на время работы открытой вкладки. */
export interface Credentials {
  idInstance: string
  apiTokenInstance: string
}

/** Поля очереди GREEN-API, нужные для личных текстовых сообщений. */
export interface Notification {
  receiptId: number
  body: {
    typeWebhook: string
    idMessage: string
    timestamp: number
    senderData?: {
      chatId: string
      chatType: string
      senderName: string
      senderContactName: string
      senderPhoneNumber: number
    }
    messageData?: {
      typeMessage: string
      textMessageData?: { textMessage: string }
      extendedTextMessageData?: { text: string }
    }
  }
}

/** Не выводим системные ошибки fetch и тело ответа, в них может попасть URL с токеном. */
export function errorText(error: unknown) {
  return error instanceof ApiError
    ? error.message
    : 'Нет связи с GREEN-API. Проверьте подключение к интернету.'
}

class ApiError extends Error {}

/** Выполняет один запрос без автоматической повторной отправки сообщения. */
async function request<T>(
  { idInstance, apiTokenInstance }: Credentials,
  action: string,
  options: RequestInit = {},
  suffix = '',
): Promise<T> {
  const base = `https://api.green-api.com/v3/waInstance${idInstance}`
  const url = `${base}/${action}/${encodeURIComponent(apiTokenInstance)}${suffix}`
  const timeout = AbortSignal.timeout(30_000)
  const response = await fetch(url, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : {},
    signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout,
    cache: 'no-store',
  })

  if (response.status === 429) {
    throw new ApiError('Слишком много запросов. Попробуйте чуть позже.')
  }
  if (response.status === 401 || response.status === 403) {
    throw new ApiError('Нет доступа. Проверьте ID, токен и статус инстанса в GREEN-API.')
  }
  if (!response.ok) {
    throw new ApiError(`GREEN-API вернул ошибку ${response.status}. Повторите попытку позже.`)
  }
  return response.json()
}

/** Проверяет готовность MAX и HTTP-очереди. Не меняет настройки чужих интеграций. */
export async function connect(session: Credentials) {
  const { stateInstance } = await request<{ stateInstance: string }>(session, 'getStateInstance')
  const problems: Record<string, string> = {
    notAuthorized: 'Сначала авторизуйте MAX в личном кабинете GREEN-API.',
    pendingPassword: 'Завершите вход в MAX в личном кабинете GREEN-API.',
    starting: 'Инстанс запускается. Попробуйте войти через несколько минут.',
    blocked: 'Аккаунт MAX заблокирован.',
  }

  if (stateInstance !== 'authorized' && stateInstance !== 'suspended') {
    throw new ApiError(problems[stateInstance] ?? 'Инстанс недоступен. Проверьте его статус в GREEN-API.')
  }

  const settings = await request<{ typeInstance: string; webhookUrl: string; incomingWebhook: string }>(
    session, 'getSettings',
  )
  if (settings.typeInstance !== 'v3') {
    throw new ApiError('Для этого чата нужен инстанс MAX.')
  }
  if (settings.webhookUrl) {
    throw new ApiError('Уведомления уходят на другой сервер. Выберите инстанс с пустым полем Webhook URL.')
  }
  if (settings.incomingWebhook !== 'yes') {
    throw new ApiError('Включите уведомления о входящих сообщениях в настройках инстанса GREEN-API.')
  }
}

/** Находит идентификатор личного чата MAX. Он не совпадает с номером телефона. */
export async function findChat(session: Credentials, phone: string, signal: AbortSignal) {
  const result = await request<{ exist: boolean; chatId?: string }>(session, 'checkAccount', {
    method: 'POST',
    body: JSON.stringify({ phoneNumber: Number(phone) }),
    signal,
  })
  if (result.exist === false) {
    throw new ApiError('Не удалось найти пользователя MAX по этому номеру.')
  }
  if (!result.chatId) {
    throw new ApiError('Не удалось проверить номер. Попробуйте позже.')
  }
  return result.chatId
}

/** Возвращает ID сообщения, которое GREEN-API принял в очередь отправки. */
export async function sendMessage(session: Credentials, chatId: string, message: string) {
  const result = await request<{ idMessage: string }>(session, 'sendMessage', {
    method: 'POST',
    body: JSON.stringify({ chatId, message }),
  })
  if (!result.idMessage) throw new ApiError('GREEN-API не подтвердил отправку сообщения.')
  return result.idMessage
}

export function receiveNotification(session: Credentials, signal: AbortSignal) {
  return request<Notification | null>(session, 'receiveNotification', { signal }, '?receiveTimeout=15')
}

export async function deleteNotification(session: Credentials, receiptId: number, signal: AbortSignal) {
  const { result } = await request<{ result: boolean }>(
    session, 'deleteNotification', { method: 'DELETE', signal }, `/${receiptId}`,
  )
  if (!result) throw new ApiError('Не удалось подтвердить получение уведомления.')
}
