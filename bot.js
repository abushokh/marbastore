require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const TOKEN = process.env.BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;

if (!TOKEN) {
  console.error('Xato: .env faylida BOT_TOKEN topilmadi.');
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

console.log('Marba Auto Parts boti ishga tushdi...');

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "Assalomu alaykum! Marba Auto Parts do'koniga xush kelibsiz.", {
    reply_markup: {
      keyboard: [[{
        text: "Do'konni ochish",
        web_app: { url: process.env.WEBAPP_URL || 'https://example.com' }
      }]],
      resize_keyboard: true
    }
  });
});

bot.on('web_app_data', (msg) => {
  const chatId = msg.chat.id;
  const user = msg.from;

  let order;
  try {
    order = JSON.parse(msg.web_app_data.data);
  } catch (e) {
    bot.sendMessage(chatId, "Buyurtmani o'qishda xatolik yuz berdi. Qaytadan urinib ko'ring.");
    return;
  }

  const itemLines = order.items.map(i =>
    `• ${i.name} (${i.model}, # ${i.pn}) — ${i.qty} dona x ${i.price.toLocaleString('ru-RU')} so'm`
  ).join('\n');

  const totalFmt = order.total.toLocaleString('ru-RU');

  const customerMsg = `Buyurtmangiz qabul qilindi!\n\n${itemLines}\n\nJami: ${totalFmt} so'm\n\nOperatorimiz tez orada siz bilan bog'lanadi.`;
  bot.sendMessage(chatId, customerMsg);

  if (ADMIN_CHAT_ID) {
    const customerName = [user.first_name, user.last_name].filter(Boolean).join(' ');
    const username = user.username ? `@${user.username}` : '(username yo\'q)';
    const adminMsg = `Yangi buyurtma!\n\nMijoz: ${customerName} ${username}\nChat ID: ${chatId}\n\n${itemLines}\n\nJami: ${totalFmt} so'm`;
    bot.sendMessage(ADMIN_CHAT_ID, adminMsg);
  }
});

bot.on('polling_error', (err) => {
  console.error('Polling xatosi:', err.message);
});