
const handler = async (m, { conn, command }) => {
  try {
    if (!m.isGroup) return m.reply("⚠️ الأمر ده للجروبات فقط.");

    const metadata = await conn.groupMetadata(m.chat);
    const participants = metadata.participants || [];

    const members = participants.map(p => ({
      jid: p.id || p.jid,
      admin: p.admin === "admin" || p.admin === "superadmin"
    })).filter(p => p.jid);

    const admins = members.filter(p => p.admin);
    const normal = members.filter(p => !p.admin);

    if (command === "كشف") {
      let text = `╭━━━〔 🌑 SHADOW 〕━━━╮
│
│  📱 إحصائيات أعضاء الجروب
│
│  👥 إجمالي الأعضاء: ${members.length}
│  👑 المشرفين: ${admins.length}
│  👤 الأعضاء: ${normal.length}
│
╰━━━━━━━━━━━━━━━━╯

> 𝑆hadow 🌑`;

      return conn.sendMessage(m.chat, {
        text,
        mentions: members.map(p => p.jid)
      }, { quoted: m });
    }

    if (command === "فحص") {
      let business = [];
      let failed = 0;

      for (const p of members) {
        try {
          if (typeof conn.getBusinessProfile !== "function") {
            failed++;
            continue;
          }

          const profile = await conn.getBusinessProfile(p.jid);

          if (profile && Object.keys(profile).length) {
            business.push(p.jid);
          }
        } catch {
          failed++;
        }
      }

      const regular = members.length - business.length;

      const text = `╭━━━〔 🌑 SHADOW SCAN 〕━━━╮
│
│  🔍 تقرير فحص الجروب
│
│  📱 إجمالي الحسابات: ${members.length}
│
│  👤 حسابات عادية: ${regular}
│  🏢 حسابات أعمال: ${business.length}
│  🔵 حسابات موثقة: غير متاح
│
│  ⚠️ تعذر فحص: ${failed}
│
╰━━━━━━━━━━━━━━━━╯

> 𝑆hadow 🌑`;

      return conn.sendMessage(m.chat, {
        text,
        mentions: [...business]
      }, { quoted: m });
    }

  } catch (e) {
    m.reply(`❌ حصل خطأ:\n${e.message}`);
  }
};

handler.usage = ["كشف", "فحص"];
handler.category = "group";
handler.command = ["كشف", "فحص"];

export default handler;
