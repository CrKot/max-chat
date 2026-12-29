import { expect, test } from '@playwright/test'

test('Повторная отправка после сбоя и получение ответа без дублей', async ({ page }) => {
  const instance = '3100000001'
  const token = 'a'.repeat(50)
  const chatId = '10000000'
  const message = 'Встречаемся в шесть?'
  const reply = 'Да, у входа'
  const receipts: number[] = []
  const confirmed: number[] = []

  await page.route('https://api.green-api.com/**', async (route) => {
    const request = route.request()
    const path = new URL(request.url()).pathname.split('/')
    const [, version, account, method, key, receiptId] = path
    expect([version, account, key]).toEqual(['v3', `waInstance${instance}`, token])

    switch (`${request.method()} ${method}`) {
      case 'GET getStateInstance':
        return route.fulfill({ json: { stateInstance: 'authorized' } })
      case 'GET getSettings':
        return route.fulfill({ json: { typeInstance: 'v3', incomingWebhook: 'yes', webhookUrl: '' } })
      case 'POST checkAccount':
        expect(request.postDataJSON()).toEqual({ phoneNumber: 79991234567 })
        return route.fulfill({ json: { exist: true, chatId } })
      case 'POST sendMessage':
        expect(request.postDataJSON()).toEqual({ chatId, message })
        // Одно сообщение приходит в двух уведомлениях. Подтвердить нужно оба.
        receipts.push(41, 42)
        return route.fulfill({ json: { idMessage: '1763115112345' } })
      case 'GET receiveNotification':
        if (!receipts.length) return route.fulfill({ json: null })
        return route.fulfill({
          json: {
            receiptId: receipts[0],
            body: {
              typeWebhook: 'incomingMessageReceived',
              idMessage: '1763115112346',
              timestamp: Math.floor(Date.now() / 1000),
              senderData: { chatId, chatType: 'user', sender: chatId, senderName: 'Анна' },
              messageData: {
                typeMessage: 'textMessage',
                textMessageData: { textMessage: reply },
              },
            },
          },
        })
      case 'DELETE deleteNotification':
        expect(Number(receiptId)).toBe(receipts.shift())
        confirmed.push(Number(receiptId))
        return route.fulfill({ json: { result: true } })
      default:
        throw new Error(`Неожиданный метод GREEN-API: ${method}`)
    }
  })

  await page.goto('/')
  await page.getByPlaceholder('idInstance').fill(instance)
  await page.getByPlaceholder('apiTokenInstance').fill(token)
  await page.getByRole('button', { name: 'Войти' }).click()
  await page.getByLabel('Номер телефона').fill('+84 912 345 678')
  await page.getByRole('button', { name: 'Создать чат' }).click()
  await expect(page.getByRole('alert')).toContainText('Введите номер')
  await page.getByLabel('Номер телефона').fill('+7 (999) 123-45-67')
  await page.getByRole('button', { name: 'Создать чат' }).click()

  const input = page.getByPlaceholder('Сообщение')
  await page.route('**/sendMessage/*', route => route.abort(), { times: 1 })
  await input.fill(message)
  await input.press('Enter')
  await expect(page.getByRole('alert')).toContainText('Нет связи')
  await expect(input).toHaveValue(message)

  const history = page.getByRole('log')
  await expect(history.getByText(message)).toHaveCount(0)
  await page.getByRole('button', { name: 'Отправить' }).click()
  await expect(history.getByText(message)).toBeVisible()
  await expect.poll(() => confirmed).toEqual([41, 42])
  await expect(history.getByText(reply)).toHaveCount(1)
  await expect(history.getByText(reply)).toBeVisible()
})
