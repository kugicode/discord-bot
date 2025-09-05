const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
] });
require('dotenv').config();

client.once('ready', () => {
    console.log('Ping Pong Bot is ready to play! 🏓');
});

client.on('messageCreate', message => {
    if (message.content === '!ping') {
        message.channel.send('Pong!');
    }
         else if (message.content === 'hello'){
        message.channel.send('hi');
    }

    if (message.content.startsWith('!battle')) {
        // Grabs the first user mentioned in the message.
        const opponent = message.mentions.users.first();

        if(!opponent){
            return message.channel.send("Sorry you need to mention a user first!");
        }

        if(opponent.id === message.author.id){
            return message.channel.send("You can't battle yourself! 😅");
        }

        //Announce
        message.channel.send(`${message.author.username} vs ${opponent.username}!`)


    const randomNumber = Math.random();

    if(randomNumber > 0.5){
        message.channel.send(`${message.author.username} wins! 🥇` );
    }
    else {
        message.channel.send(`${opponent.username} wins! 🏆` );
    }



}
    
    });

 



client.login(process.env.DISCORD_TOKEN);