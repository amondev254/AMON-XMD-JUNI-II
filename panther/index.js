const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { delay } = require('@whiskeysockets/baileys');

/**
 * Generate a random short session ID (18 chars).
 */
function pantherId() {
    return crypto.randomBytes(9).toString('base64')
        .replace(/[+/=]/g, '')
        .slice(0, 18);
}

/**
 * Recursively delete a file or directory. Never throws.
 */
async function removeFile(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            fs.rmSync(filePath, { recursive: true, force: true });
        }
    } catch (_) { /* ignore */ }
}

/**
 * Send a "connected" welcome message to the owner, then attempt to
 * auto-join the configured channel and group.
 */
async function sendConnectedMessage(sock, ownerJid, opts = {}) {
    const {
        repo = 'https://github.com/Amon/AMON-XMD',
        channel = 'https://whatsapp.com/channel/0029VbDyZnG7NoZzRQbTHY0z',
        host = 'https://official.gurutechlab.co.ke',
        footer = '> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀᴍᴏɴ-xᴍᴅ & ᴊɪɴᴜ-ɪɪ*',
        groupInvite = 'https://chat.whatsapp.com/G9iOcNV0Y4pIk8W14NOUm4?s=cl&p=a&iam=2',
        botName = 'AMON-XMD',
    } = opts;

    const text = `
╭─✧ 「 *${botName}* 」
│
│ ✅ *Successfully Connected!*
│
│ 📦 *Repo:* ${repo}
│
│ 📢 *Channel:*
│ ${channel}
│
│ 👥 *Group:*
│ ${groupInvite}
│
│ 🌐 *Host:* ${host}
│
│ ⚡ Your session ID will arrive shortly.
│
╰───────────────
${footer}
`.trim();

    await sock.sendMessage(ownerJid, { text });

    // Auto-join channel (best-effort)
    try {
        await sock.newsletterFollow('120363412640750582@newsletter');
        await delay(800);
    } catch (e) {
        console.error('[connected] Channel follow skipped:', e.message);
    }

    // Auto-join group (best-effort)
    try {
        const inviteCode = groupInvite.split('/').pop().split('?')[0];
        await sock.groupAcceptInvite(inviteCode);
    } catch (e) {
        console.error('[connected] Group join skipped:', e.message);
    }
}

module.exports = {
    pantherId,
    removeFile,
    sendConnectedMessage,
};
