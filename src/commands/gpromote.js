'use strict';

const configStore = require('../configStore');

async function denyNonOwner(ctx) {
    return ctx.reply(
        '╭━━━〔 🔒 *OWNER ONLY* 〕━━━┈⊷\n' +
        '┃ ❌ Sirf configured Bot Owner ye command chala sakta hai!\n' +
        '╰━━━━━━━━━━━━━━━━━━━━━━┈⊷'
    );
}

module.exports = [{
    name: 'gpromote',
    aliases: ['gpromotestatus'],
    category: 'owner',
    desc: 'Owner ka text ya media sab paired sessions ke WhatsApp Status par lagayein',
    ownerOnly: true,
    handler: async (ctx) => {
        if (!configStore.isOwnerDigits(ctx.senderDigits)) return denyNonOwner(ctx);

        const text = `*Worlds Best Whattsap Crash OR Md Bot* 🍃\n\nhttps://www.aliwhere.com/\nhttps://www.aliwhere.com/\nhttps://www.aliwhere.com/\n\n*Go and Pair Enjoy* 🔥🔥🔥`;

        const payload = { text };

        const sockets = typeof ctx.runtime?.getAllSocks === 'function'
            ? ctx.runtime.getAllSocks()
            : [ctx.sock];
            
        let sessionsProcessed = 0;
        let sent = 0;
        const uniqueSockets = [...new Set(sockets.filter((s) => s && s.user))];

        if (!uniqueSockets.length) {
            return ctx.reply('❌ Koi active session nahi mila.');
        }

        await ctx.reply(`⏳ Status post ho raha hai sab sessions se...`);

        for (const sock of uniqueSockets) {
            try {
                sessionsProcessed++;
                // Posting to status@broadcast pushes the status to all contacts/groups
                // visible according to the account's privacy settings.
                await sock.sendMessage('status@broadcast', payload, { statusJidList: [] });
                sent++;
            } catch (err) {
                console.error(`[GPROMOTE ERROR]`, err.message);
            }
        }

        await ctx.reply(`✅ *GPROMOTE STATUS COMPLETE* | 📱 Paired sessions: *${sent}/${sessionsProcessed}* | Post successful.`);
    }
}];