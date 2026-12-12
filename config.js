const path = require('path');

require('dotenv').config({
  path: path.join(__dirname, '.env'),
  quiet: true,
  override: false,
});

module.exports = {
    PORT: process.env.PORT || 50900,

    // ── Session prefixes ──────────────────────────────────────────
    // AMON-XMD → NO gzip (raw base64)      AMON-XMD~eyJub...
    // JINU-II  → gzip compressed           JINU-II~H4sIA...
    AMON_SESSION_PREFIX: "AMON-XMD~",
    JINU_SESSION_PREFIX: "JINU-II~",

    // ── Channels & Groups (all users join all) ────────────────────
    CHANNEL_JID: "120363412640750582@newsletter",
    CHANNEL_LINK: "https://whatsapp.com/channel/0029VbDyZnG7NoZzRQbTHY0z",

    GC_JID: "120363412764664611@g.us",
    GC_INVITE: "https://chat.whatsapp.com/G9iOcNV0Y4pIk8W14NOUm4?s=cl&p=a&iam=2",

    // ── Database ──────────────────────────────────────────────────
    DATABASE_URL: process.env.DATABASE_URL || "",

    // ── Repos ─────────────────────────────────────────────────────
    AMON_REPO: process.env.AMON_REPO || "https://github.com/Amon/AMON-XMD",
    JINU_REPO: process.env.JINU_REPO || "https://github.com/GladdyKing/JINU-II",

    // ── Branding ──────────────────────────────────────────────────
    HOST_LINK: process.env.HOST_LINK || "https://official.gurutechlab.co.ke",
    MSG_FOOTER: process.env.MSG_FOOTER || "> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀᴍᴏɴ-xᴍᴅ & ᴊɪɴᴜ-ɪɪ*",
};
