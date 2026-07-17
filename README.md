# Marba Auto Parts — Telegram bot

Bu bot Mini App (do'kon)dan kelgan buyurtmalarni qabul qilib, mijozga tasdiq va sizga (admin) xabar yuboradi.

## O'rnatish

1. Node.js o'rnatilgan bo'lishi kerak (nodejs.org).
2. Terminalda shu papkaga o'ting va kutubxonalarni o'rnating:
   ```
   npm install
   ```
3. `.env` faylini oching:
   - `BOT_TOKEN` — allaqachon to'ldirilgan (sizning bot tokeningiz).
   - `ADMIN_CHAT_ID` — buyurtma xabarlarini qaysi chatga olishni xohlasangiz, shu yerga yozing (pastda qanday topishni ko'rsataman).
   - `WEBAPP_URL` — do'koningiz joylashtirilgan (hosting qilingan) havola. Hozircha bo'sh/namunaviy, do'konni hostingga joylagach shu yerga qo'ying.
4. Botni ishga tushiring:
   ```
   npm start
   ```

## ADMIN_CHAT_ID ni qanday topish mumkin

1. Telegram'da @userinfobot ga o'ting va `/start` bosing — u sizning chat ID'ingizni ko'rsatadi.
2. Shu raqamni `.env` faylidagi `ADMIN_CHAT_ID` ga yozing.
3. Botni qayta ishga tushiring.

## Muhim eslatmalar

- `.env` faylini hech qachon ochiq joyga (GitHub public repo, boshqa odamlarga) yubormang — u tokeningizni o'z ichiga oladi.
- Bot doimiy ishlashi uchun uni serverda (masalan, Railway, Render, yoki oddiy VPS) ishga tushirish kerak — kompyuteringizni yopsangiz, bot ham to'xtaydi.
- Do'kon (Mini App) fayli alohida hostingda (GitHub Pages, Vercel va h.k.) joylashtirilishi kerak, keyin uning havolasini shu botga (`WEBAPP_URL` yoki @BotFather orqali) ulaysiz.