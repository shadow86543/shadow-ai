
const handler = async (m, { conn, command }) => {
  try {
    if (!m.isGroup) {
      return m.reply("⚠️ الأمر ده للجروبات فقط.");
    }

    const cmd = String(command || "").replace(/^[.!#]/, "").trim()
      || String(m.text || "").trim().split(/\s+/)[0].replace(/^[.!#]/, "");

    const metadata = await conn.groupMetadata(m.chat);
    const participants = metadata.participants || [];

    const members = participants.map(p => ({
      jid: p.id || p.jid,
      admin: p.admin === "admin" || p.admin === "superadmin"
    })).filter(p => p.jid);

    const admins = members.filter(p => p.admin);
    const normal = members.filter(p => !p.admin);

    if (cmd === "كشف") {
      const text = `
╭━━━〔 🌑 𝐒𝐇𝐀𝐃𝐎𝐖 〕━━━╮

📱 إحصائيات أعضاء الجروب

👥 إجمالي الأعضاء: ${members.length}

👑 المشرفين: ${admins.length}
👤 الأعضاء: ${normal.length}

╰━━━━━━━━━━━━━━━━╯

> 𝑆hadow 🌑`;

      return await conn.sendMessage(m.chat, {
        text,
        mentions: members.map(p => p.jid)
      }, { quoted: m });
    }

    if (cmd === "فحص") {
      const text = `
╭━━━〔 🌑 𝐒𝐇𝐀𝐃𝐎𝐖 𝐒𝐂𝐀𝐍 〕━━━╮

🔍 تقرير فحص الجروب

📱 إجمالي الحسابات: ${members.length}

👑 المشرفين: ${admins.length}
👤 الأعضاء: ${normal.length}

🔵 حالة التوثيق:
غير متاحة من بيانات الجروب.

🏢 حسابات الأعمال:
غير متاحة للفحص الجماعي.

╰━━━━━━━━━━━━━━━━╯

> 𝑆hadow 🌑`;

      return await conn.sendMessage(m.chat, {
        text
      }, { quoted: m });
    }

    return m.reply("⚠️ استخدم .كشف أو .فحص");

  } catch (e) {
    return m.reply(`❌ حصل خطأ:\n${e.message}`);
  }
};

handler.usage = ["كشف", "فحص"];
handler.category = "group";
handler.command = ["كشف", "فحص"];

export default handler;
