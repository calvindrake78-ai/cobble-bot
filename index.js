const mineflayer = require('mineflayer');
const http = require('http');

const options = {
  host: 'CobbleNet-se6q.aternos.me',
  port: 29980,
  username: 'CobbleBot',
  version: '1.21.11'
};

function createBot() {
  const bot = mineflayer.createBot(options);

  bot.on('spawn', () => {
    console.log('✅ CobbleBot has joined the server.');

    // Anti-AFK: Makes the bot jump every 5 minutes to stay active
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 300000); 
  });

  bot.on('chat', (username, message) => {
    if (username === bot.username) return;
    if (message === '!status') bot.chat('I am online and keeping the server awake!');
  });

  bot.on('error', (err) => console.log('❌ Error:', err.message));

  bot.on('end', () => {
    console.log('🔄 Disconnected. Reconnecting in 30 seconds...');
    setTimeout(createBot, 30000);
  });
}

createBot();

// --- RENDER KEEP-ALIVE SERVER ---
// Render looks for this to confirm the app is "healthy"
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.write("Ghost Bot is Running 24/7");
  res.end();
});

// Render provides a PORT environment variable automatically
const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Web server listening on port ${PORT}`);
});