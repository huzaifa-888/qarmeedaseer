# Qarmeedasir.com — Next.js Website

قرميد و مظلات (Tile Roofing, Shades, Privacy Screens & Decor) — خميس مشيط، سعودی عرب

## چلانے کا طریقہ (Local Setup)

```bash
npm install
npm run dev
```

پھر browser میں کھولیں: http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Deploy

سب سے آسان طریقہ [Vercel](https://vercel.com) پر deploy کرنا ہے:

1. اس folder کو GitHub repo میں push کریں
2. Vercel پر repo import کریں — کوئی extra config کی ضرورت نہیں
3. اپنا domain (qarmeedasir.com یا موجودہ website3.me) Vercel project سے connect کر دیں

## Structure

- `app/page.tsx` — Home page (Hero, Services, About, Gallery, Contact)
- `app/booking/page.tsx` — Booking form جو WhatsApp پر message بھیجتا ہے
- `components/` — تمام reusable sections
- `app/globals.css`, `tailwind.config.ts` — design tokens (colors, fonts)

## اگلے steps (Client کے لیے)

- Gallery section میں فی الحال placeholder cards ہیں — اصل project کی تصاویر `components/Gallery.tsx` میں لگا دیں (Next.js `<Image>` component استعمال کریں)
- Contact info (`phone`, `email`, `WhatsApp`) `components/Header.tsx`, `Hero.tsx`, `ContactCTA.tsx`, `Footer.tsx` اور `BookingForm.tsx` میں ہے
- Domain اور email جیسی details تبدیل کرنی ہوں تو انہی files میں update کریں
