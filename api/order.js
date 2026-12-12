// Vercel Serverless Function: /api/order
// Telegram Bot integratsiyasi — tokenlar faqat Environment Variables orqali olinadi!

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  // Vercel Dashboard -> Settings -> Environment Variables qismida kiritiladi:
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    return res.status(500).json({
      ok: false,
      error: "TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan."
    });
  }

  try {
    const { customer, items, totalPrice, totalItems } = req.body || {};

    if (!customer?.name || !customer?.phone || !customer?.address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ ok: false, error: "Buyurtma ma'lumotlari to'liq emas." });
    }

    const formatSum = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
    const escapeHtml = (str) =>
      String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const itemLines = items
      .map(
        (item, idx) =>
          `${idx + 1}. <b>${escapeHtml(item.name)}</b> — ${item.qty} dona × ${formatSum(item.price)}`
      )
      .join("\n");

    const text = [
      "🛒 <b>YANGI BUYURTMA — VoltWave</b>",
      "",
      `👤 <b>Mijoz:</b> ${escapeHtml(customer.name)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(customer.phone)}`,
      `📍 <b>Manzil:</b> ${escapeHtml(customer.address)}`,
      "",
      "📦 <b>Tanlangan mikrovalnovkalar:</b>",
      itemLines,
      "",
      `🔢 <b>Jami soni:</b> ${totalItems} dona`,
      `💰 <b>Jami summa:</b> <b>${formatSum(totalPrice)}</b>`
    ].join("\n");

    const tgRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: "HTML"
      })
    });

    const tgData = await tgRes.json();
    if (!tgRes.ok || !tgData.ok) {
      return res.status(502).json({ ok: false, error: "Telegram API xatosi", details: tgData });
    }

    return res.status(200).json({ ok: true, messageId: tgData.result?.message_id });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
