const products = require('../products.json');
const crypto = require('crypto');

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({success:false,error:'Faqat POST so‘rovi ruxsat etiladi.'}); }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(503).json({success:false,error:'Buyurtma xizmati sozlanmagan. Administrator Telegram sozlamalarini kiritishi kerak.'});
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim().slice(0,100);
    const phone = String(body.phone || '').trim();
    const address = String(body.address || '').trim().slice(0,300);
    const telegram = String(body.telegram || '').trim().slice(0,80);
    const note = String(body.note || '').trim().slice(0,500);
    if (name.length < 2 || !/^\+?[0-9\s()-]{9,20}$/.test(phone) || address.length < 5)
      return res.status(400).json({success:false,error:'Ism, telefon yoki manzil ma’lumotlari noto‘g‘ri.'});
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30)
      return res.status(400).json({success:false,error:'Buyurtmadagi mahsulotlar noto‘g‘ri.'});
    let total = 0;
    const lines = [];
    for (const item of body.items) {
      const id = Number(item.id), qty = Number(item.qty);
      const p = products.find(x => x.id === id);
      if (!p || !Number.isInteger(qty) || qty < 1 || qty > 20)
        return res.status(400).json({success:false,error:'Mahsulot yoki miqdor tekshiruvdan o‘tmadi.'});
      total += p.price * qty;
      lines.push(`• ${p.name} — ${p.price.toLocaleString('uz-UZ')} so‘m × ${qty}`);
    }
    const orderId = 'LM-' + crypto.randomBytes(4).toString('hex').toUpperCase();
    const safe = s => s.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
    const message = [
      '🛍 <b>YANGI BUYURTMA — LUMORA</b>',
      `🧾 Buyurtma: <b>${orderId}</b>`,
      `👤 Mijoz: ${safe(name)}`,
      `📞 Telefon: ${safe(phone)}`,
      telegram ? `✈️ Telegram: ${safe(telegram)}` : '',
      `📍 Manzil: ${safe(address)}`,
      '', '📦 <b>Mahsulotlar:</b>', ...lines,
      '', `💰 <b>Umumiy summa: ${total.toLocaleString('uz-UZ')} so‘m</b>`,
      `📝 Izoh: ${safe(note || '—')}`
    ].filter(Boolean).join('\n');
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:chatId,text:message,parse_mode:'HTML'})
    });
    const result = await tg.json();
    if (!tg.ok || !result.ok) return res.status(502).json({success:false,error:'Telegram xabarni qabul qilmadi. Keyinroq qayta urinib ko‘ring.'});
    return res.status(200).json({success:true,orderId});
  } catch (e) {
    return res.status(500).json({success:false,error:'Serverda kutilmagan xatolik yuz berdi.'});
  }
};