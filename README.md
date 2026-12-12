# VoltWave — Mikroto‘lqinli pechlar do‘koni

## Ishga tushirish
- `index.html` faylini brauzerda ochib katalogni ko‘rishingiz mumkin.
- Buyurtmalarni Telegram botga yuborish uchun loyihani Vercel'ga deploy qiling.
- Vercel Dashboard → Project → Settings → Environment Variables bo‘limida:
  - `TELEGRAM_BOT_TOKEN` — BotFather bergan token.
  - `TELEGRAM_CHAT_ID` — buyurtmalar keladigan chat yoki guruh ID.
- O‘zgaruvchilarni saqlagach, loyihani qayta deploy qiling.

## Muhim
- Telegram tokenini hech qachon `app.js` yoki HTML ichiga yozmang.
- Xaridorlar fikri formasi hozircha foydalanuvchining brauzeridagi `localStorage` da saqlanadi. Bu sharhlar boshqa qurilmalarga yoki administratorga avtomatik yuborilmaydi.
- Sharhlar bo‘limidagi dastlabki uchta fikr dizayn namunasi ekanligi aniq belgilangan; ularni haqiqiy mijoz fikri deb qabul qilmang.
- Narx, mavjudlik, kafolat va yetkazib berish tafsilotlarini buyurtma tasdiqlanishidan oldin aniqlashtiring.
