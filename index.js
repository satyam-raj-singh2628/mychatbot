const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
} = require("discord.js");

require("dotenv").config();
const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// Register slash commands
const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with pong!"),
  new SlashCommandBuilder().setName("hello").setDescription("Says hello!"),
  new SlashCommandBuilder()
    .setName("help")
    .setDescription("Shows all commands!"),
].map((cmd) => cmd.toJSON());

const rest = new REST({ version: "10" }).setToken(TOKEN);
rest
  .put(Routes.applicationCommands(CLIENT_ID), { body: commands })
  .then(() => console.log("✅ Slash commands registered!"))
  .catch(console.error);

client.on("clientReady", (c) => {
  console.log(`Logged in as ${c.user.tag}!`);
});

// Handle normal messages (prefix commands)
client.on("messageCreate", (message) => {
  console.log(
    `Received message: ${message.content} from ${message.author.tag}`,
  );
  if (message.author.bot) return;

  if (message.content === "ping") {
    message.reply("pong");
  }

  if (message.content === "hello") {
    message.reply("Hello! How are you?");
  }

  if (message.content === "help") {
    message.reply("Commands: ping, hello, help");
  }
});

// Handle slash commands (interactions)
client.on("interactionCreate", (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    interaction.reply("Pong! 🏓");
  }

  if (interaction.commandName === "hello") {
    interaction.reply("Hello! How are you? 👋");
  }

  if (interaction.commandName === "help") {
    interaction.reply("Commands: `/ping`, `/hello`, `/help`");
  }
});

client.login(TOKEN);
