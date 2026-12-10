# LUMORA — Illuminate Your World

Premium qandillar internet-do‘koni. Frontend: HTML5, CSS3 va Vanilla JavaScript. Backend buyurtma endpointi: Vercel Serverless Function.

## Ishga tushirish
1. `qandil.zip` dan olingan rasmlar loyiha ichidagi `assets/images/` papkasiga joylangan — bu arxivda 46 ta rasm bor.
2. ZIP arxivni oching va LUMORA papkasini VS Code'da oching.
3. Lokal ko‘rish uchun VS Code Live Server ishlatishingiz mumkin. Telegram buyurtma API'sini lokal sinash uchun Vercel CLI kerak: `npm i -g vercel`, so‘ng `vercel dev`.
4. GitHub'da yangi repository yarating. LUMORA ichidagi barcha fayllarni repository'ga commit/push qiling.
5. https://vercel.com saytiga kiring, Add New → Project ni tanlang va GitHub repository'ni import qiling. Build command talab qilinmaydi; deploy qiling.
6. Vercel Project → Settings → Environment Variables bo‘limida quyidagilarni qo‘shing:
   - `TELEGRAM_BOT_TOKEN` = BotFather bergan maxfiy bot token
   - `TELEGRAM_CHAT_ID` = buyurtmalar boradigan chat yoki shaxsiy chat ID
   Production (hamda kerak bo‘lsa Preview/Development) muhitlarini belgilang va Redeploy qiling.
7. `.env.example` — namuna. Haqiqiy `.env` faylni GitHub'ga yuklamang. `.gitignore` uni chetlab o‘tadi.

## Telegram bot sozlash
1. Telegram'da `@BotFather` ni oching va `/newbot` yuboring.
2. Bot nomi va username tanlang. BotFather bergan tokenni maxfiy saqlang; uni faqat Vercel Environment Variables ichiga kiriting.
3. O‘zingiz yaratgan bot chatini ochib Start bosing.
4. Chat ID olish uchun botga xabar yuboring, so‘ng brauzerda `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates` manzilini oching. Javobdagi `message.chat.id` qiymatini oling. Tokenni hech kimga yubormang.
5. `TELEGRAM_CHAT_ID` ga shu qiymatni qo‘shing. Guruhga yuborish kerak bo‘lsa, botni guruhga qo‘shing va guruh chat ID'sidan foydalaning.
6. Vercel'da Redeploy qiling. Saytda test buyurtma yuboring va Telegram chatga kelganini tekshiring.

## Yangilash
Kodlarni o‘zgartirgach GitHub'ga commit/push qiling. Vercel ulangan bo‘lsa, yangi commit avtomatik deploy bo‘ladi.

## Ishlaydigan funksiyalar
- 46 ta mahalliy mahsulot rasmi va katalog kartochkalari.
- Qidiruv, kategoriya filtri, narx bo‘yicha saralash.
- Savatcha, miqdor boshqaruvi, jami summa, localStorage.
- Sevimlilar, mahsulot tafsilotlari.
- 4 til uchun interfeys lug‘ati, tanlangan tilni saqlash.
- Dark/Light rejimi, mobil navigatsiya.
- Buyurtma formasi va server tomonda mahsulot ID/narx/miqdor tekshiruvi.
- Telegram tokeni faqat serverda ishlatiladi.

## Tashqi sozlash talab qiladigan qismlar
- Telegram buyurtma yuborish uchun `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` shart. Kiritilmagan bo‘lsa API xato qaytaradi; buyurtma muvaffaqiyatli deb ko‘rsatilmaydi.
- Kirish/ro‘yxatdan o‘tish sahifalari hozircha autentifikatsiya ulanmaganini ochiq bildiradi. Haqiqiy foydalanuvchi tizimi uchun Supabase Auth yoki Firebase Auth loyihasi, public konfiguratsiya va server-side tekshiruv qo‘shish zarur. Ushbu versiya soxta login yaratmaydi.
- Narxlar demo katalog qiymatlari. Haqiqiy savdo oldidan `products.json` dagi narx va mahsulot tavsiflarini tekshirib yangilang.

## Eslatma
Frontendni `file://` orqali ochish o‘rniga Live Server yoki Vercel'dan foydalaning. Buyurtma API'si faqat Vercel serverless muhitida ishlaydi.
