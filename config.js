const path = require('path');

require('dotenv').config({
  path: path.join(__dirname, '.env'),
  quiet: true,
  override: false,
});

module.exports = {
    PORT: process.env.PORT || 50900,

    // ── Session prefixes ──────────────────────────────────────────
    // AMON-XMD  → gzip-compressed session (AMON-XMD~base64)
    // JINU-II   → raw/non-gzip session   (JINU-II~base64)
    AMON_SESSION_PREFIX: "AMON-XMD~",
    JINU_SESSION_PREFIX: "JINU-II~",

    // Legacy aliases kept so old imports don't break
    SESSION_PREFIX: "AMON-XMD~",
    PANTHER_SESSION_PREFIX: "JINU-II~",
    GURU_SESSION_PREFIX: "AMON-XMD~",

    // ── Channels & Groups (all users join all) ────────────────────
    // Main channel
    CHANNEL_JID: "120363412640750582@newsletter",
    CHANNEL_LINK: "https://whatsapp.com/channel/0029VbDyZnG7NoZzRQbTHY0z",

    // Secondary channel
    CHANNEL2_JID: "120363408668355773@newsletter",
    CHANNEL2_LINK: "https://whatsapp.com/channel/0029VbCWYqLL2ATzi4QP901q",

    // Group
    GC_JID: "120363412764664611@g.us",
    GC_INVITE: "https://chat.whatsapp.com/G9iOcNV0Y4pIk8W14NOUm4?s=cl&p=a&iam=2",

    // ── Database ──────────────────────────────────────────────────
    DATABASE_URL: process.env.DATABASE_URL || "",

    // ── Repos / branding ──────────────────────────────────────────
    AMON_REPO: process.env.AMON_REPO || "https://github.com/GladdyKing/AMON-XMD",
    JINU_REPO: process.env.JINU_REPO || "https://github.com/GladdyKing/JINU-II",
    BOT_REPO: process.env.BOT_REPO || "https://github.com/GladdyKing/AMON-XMD",

    HOST_LINK: process.env.HOST_LINK || "https://official.gurutechlab.co.ke",
    MSG_FOOTER: process.env.MSG_FOOTER || "> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀᴍᴏɴ-xᴍᴅ & ᴊɪɴᴜ-ɪɪ*",
};