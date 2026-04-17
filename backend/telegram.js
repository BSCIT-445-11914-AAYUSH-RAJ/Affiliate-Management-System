const axios = require('axios');
require('dotenv').config();

const sendTelegramMessage = async (chatId, message) => {
  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  try {
    await axios.post(url, {
      chat_id: chatId,
      text: message,
      parse_mode: 'HTML'
    });
  } catch (error) {
    console.error('Error sending Telegram message:', error);
  }
};

module.exports = { sendTelegramMessage };