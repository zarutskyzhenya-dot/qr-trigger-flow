# QR-Trigger Flow — Статус проекту

## Що зроблено

- Node.js сервер (Express + Socket.io) — `server.js`
- iPad PWA слайд-шоу — `public/index.html`
- Service Worker — кешує слайди локально на iPad при першому запуску
- Guard на відсутні env vars — `/go/1` і `/go/2` повертають 500 замість краша
- Fallback на зламані зображення — `onerror` ховає слайд
- Idle таймер — повертає на перший слайд після 60 сек, перезапускається циклічно
- Задеплоєно на GitHub: https://github.com/zarutskyzhenya-dot/qr-trigger-flow
- Задеплоєно на Render: https://qr-trigger-flow.onrender.com

## Архітектура

```
QR-код на столику
    ↓ сканує клієнт
GET /go/1  →  Socket.io emit('switch', {playlist:'instagram'})  →  iPad міняє плейліст
           →  302 redirect → URL_GOOGLE (Google Reviews)

GET /go/2  →  Socket.io emit('switch', {playlist:'google'})    →  iPad міняє плейліст
           →  302 redirect → URL_INSTAGRAM
```

## Структура файлів

```
server.js               — бекенд
package.json            — залежності (express, socket.io)
public/
  index.html            — iPad PWA
  sw.js                 — Service Worker (кеш слайдів)
  slides/               — ПОРОЖНЬО — сюди класти картинки
    promo1.jpg
    promo2.jpg
    google_qr.jpg
    instagram_qr.jpg
```

## Доробити після запуску (не критично)

- Debounce на `/go/1` і `/go/2` — захист від кількох сканувань підряд (3 сек)
- `resetIdleTimer` на touch/click events на iPad — зараз не скидається при дотику

## Що залишилось

1. Підготувати слайди (4 картинки) → покласти в `public/slides/` → git push
2. Render Dashboard → Environment → вписати реальні URL:
   - `URL_GOOGLE` — посилання на Google Reviews
   - `URL_INSTAGRAM` — посилання на Instagram
3. Cron-job.org → GET `https://qr-trigger-flow.onrender.com/ping` кожні 12 хв (щоб Render не засинав)
4. iPad → Safari → відкрити `https://qr-trigger-flow.onrender.com` → «Додати на екран Домой» → Guided Access

## Плейлісти

| Плейліст | Слайди |
|----------|--------|
| google | promo1 → promo2 → google_qr |
| instagram | promo1 → promo2 → instagram_qr |

Перемикання: QR Google → iPad показує instagram плейліст (і навпаки).
Логіка: поки клієнт читає QR і йде на Google — iPad вже переключився на Instagram плейліст для наступного.
