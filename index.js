const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.DirectMessages,
  ]
});

const BOT_TOKEN = 'MTQ4MzkwNzQzNjcxNTgzOTcxMQ.G5MPMX.z5Wog0UnaDzzQO6UJokA8kMRrvbR3EuF2rSPSc';

client.once('ready', () => {
  console.log(`✅ Bot is online as ${client.user.tag}`);
});

// DM endpoint — called from admin panel
app.post('/send-dm', async (req, res) => {
  const { discordId, status, role } = req.body;

  if (!discordId || !status || !role) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const user = await client.users.fetch(discordId);

    let message = '';

    if (status === 'accepted') {
      message = `
🎉 **Congratulations!**

Your staff application for **${role}** in **Nobal City** has been **accepted!** ✅

Welcome to the team! A senior staff member will contact you soon with further instructions.

— *Nobal City Staff Team* 🏙️
      `.trim();
    } else if (status === 'rejected') {
      message = `
Hey there,

Thank you for applying to be **${role}** in **Nobal City**. ❌

Unfortunately your application was **not accepted** at this time. Don't be discouraged — you can apply again in the future!

— *Nobal City Staff Team* 🏙️
      `.trim();
    } else {
      message = `
Hey there,

Your **${role}** application in **Nobal City** is currently **under review** ⏳

We will get back to you soon!

— *Nobal City Staff Team* 🏙️
      `.trim();
    }

    await user.send(message);
    res.json({ success: true, message: `DM sent to ${user.tag}` });

  } catch (e) {
    console.error('DM error:', e.message);
    res.status(500).json({ error: 'Could not send DM. User may have DMs disabled.' });
  }
});

app.get('/', (req, res) => res.send('Nobal City Bot is running! 🏙️'));

client.login('MTQ4MzkwNzQzNjcxNTgzOTcxMQ.G5MPMX.z5Wog0UnaDzzQO6UJokA8kMRrvbR3EuF2rSPSc');;
app.listen(3000, () => console.log('🚀 API running on port 3000'));
