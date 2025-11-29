// deploy.js
const { REST, Routes, SlashCommandBuilder } = require("discord.js");
require("dotenv").config();

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

// Daftar command (hardcode)
const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Cek delay bot")
    .toJSON(),
];

(async () => {
  try {
    console.log(`[Deploy] Menghapus semua GLOBAL commands...`);
    await rest.put(
      Routes.applicationCommands(process.env.BOT_ID),
      { body: [] }
    );
    console.log(`[Deploy] Semua GLOBAL commands terhapus.`);

    console.log(`[Deploy] GLOBAL commands baru (${commands.length})...`);
    await rest.put(
      Routes.applicationCommands(process.env.BOT_ID),
      { body: commands }
    );

    console.log("[Deploy] GLOBAL sukses!");
  } catch (err) {
    console.error("💥 Error deploy:", err);
  }
})();