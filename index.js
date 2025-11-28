const telegrambot = require('node-telegram-bot-api');
// const dotenv = require('dotenv');
const axios = require('axios');

// dotenv.config();

// console.log(process.env.Telegram_token);

// const bot = new telegrambot(process.env.Telegram_token,{polling:true});

// bot.on('message',(msg)=>{
//     const chatId = msg.chat.id;

//     bot.sendMessage(chatId,'Hi there! I am working');
// });


bot.onText(/\/joke/, async(msg)=>{
    const response = await axios.get('http://www.official-joke-api.appspot.com/random_joke');
    console.log(response.data);

    const setup = response.data.setup;
    const punchline = response.data.punchline;

    bot.sendMessage(msg.chat.id,setup + " " + punchline);
    
})