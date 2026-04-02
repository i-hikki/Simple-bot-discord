// src/index.js
require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  Events,
  ActivityType,
  Partials
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessageReactions,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
  presence: {
    status: "idle",
    activities: [
      { name: "Seliee.. ", type: ActivityType.Watching },
    ],
  },
});

// =============================
// Bot Ready
// =============================
client.once(Events.ClientReady, async (bot) => {
  console.log(`✅ | Bot Ready! Logged in as ${bot.user.tag}`);

  try {
    const commands = [
      {
        name: "ping",
        description: "Cek delay bot"
      }
    ];

    await client.application.commands.set(commands);
    console.log("📡 | Slash command loaded!");
  } catch (err) {
    console.error("❌ | Gagal register:", err.message);
  }
});

// =============================
// Interaction Handler
// =============================
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    const embed = {
      title: "🏓 Pong!",
      description: `Latency: **${interaction.client.ws.ping}ms**`,
      color: 0x00ff99,
      timestamp: new Date(),
    };

    return interaction.reply({
      embeds: [embed],
      ephemeral: true
    });
  }
});

// =============================
// Error handlers
// =============================
client.on(Events.Error, (err) => {
  console.error(`❌ | Client Error: ${err.message}`);
});

process.on("uncaughtException", (err) => {
  console.error(`🔥 | Uncaught Exception: ${err.stack || err.message}`);
});

process.on("unhandledRejection", (reason) => {
  console.error(`⚠️ | Unhandled Rejection: ${reason}`);
});

// =============================
// Login
// =============================
client.login(process.env.TOKEN);