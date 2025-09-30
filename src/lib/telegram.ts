import axios from 'axios'

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

interface TelegramMessage {
  title: string
  message: string
  type?: 'info' | 'success' | 'warning' | 'error'
}

export async function sendTelegramNotification({
  title,
  message,
  type = 'info',
}: TelegramMessage): Promise<boolean> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.warn('Telegram bot credentials not configured')
    return false
  }

  const emoji = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌',
  }

  const text = `${emoji[type]} *${title}*\n\n${message}`

  try {
    await axios.post(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      chat_id: TELEGRAM_CHAT_ID,
      text,
      parse_mode: 'Markdown',
    })
    return true
  } catch (error) {
    console.error('Failed to send Telegram notification:', error)
    return false
  }
}

export async function notifyNewPost(postTitle: string, authorName: string) {
  await sendTelegramNotification({
    title: 'New Post Published',
    message: `📝 "${postTitle}" by ${authorName}`,
    type: 'success',
  })
}

export async function notifyNewUser(username: string, email: string) {
  await sendTelegramNotification({
    title: 'New User Registration',
    message: `👤 ${username} (${email}) has registered`,
    type: 'info',
  })
}

export async function notifyNewComment(postTitle: string, commenterName: string) {
  await sendTelegramNotification({
    title: 'New Comment',
    message: `💬 ${commenterName} commented on "${postTitle}"`,
    type: 'info',
  })
}