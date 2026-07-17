# DHRUVDEV Portfolio

Official portfolio website for DHRUVDEV, featuring selected web, product, and fitness projects.

## Structure

- `index.html` — site markup
- `styles.css` — responsive visual design
- `app.js` — frontend interactions
- `api/` — contact, status, and Telegram webhook serverless endpoints
- `assets/` — favicon, profile imagery, project previews, and reference artwork

## Telegram + Vercel setup

Add these Vercel environment variables for **Production, Preview, and Development** as needed, then redeploy:

- `TELEGRAM_BOT_TOKEN` — token from BotFather
- `TELEGRAM_ADMIN_ID` — your numeric Telegram user ID (not username)
- `TELEGRAM_WEBHOOK_SECRET` — a private random string (recommended)
- `KV_REST_API_URL` and `KV_REST_API_TOKEN` — Vercel KV credentials
  - Upstash aliases `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are also supported.

The admin must open the bot and press **Start**. Telegram bots cannot initiate a private chat before the user starts the bot.

### Register the Telegram webhook

Deploy first, then register the exact production endpoint once. Replace the placeholders locally; never commit the real token or secret:

```bash
curl -X POST "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://<YOUR-VERCEL-DOMAIN>/api/telegram-webhook","secret_token":"<TELEGRAM_WEBHOOK_SECRET>","allowed_updates":["message"]}'
```

Check registration:

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getWebhookInfo"
```

Opening `https://<YOUR-VERCEL-DOMAIN>/api/telegram-webhook` shows a safe configuration health check without exposing secrets.

### Bot commands

Only `TELEGRAM_ADMIN_ID` can run commands:

- `/available` and `/unavailable` — update the header badge
- `/status` — show current availability
- `/add USER_ID` — add another contact-alert recipient
- `/remove USER_ID` — remove a recipient
- `/list` — list recipients

An added user must first open the bot and press **Start**. They receive contact alerts but cannot run admin commands.

## Troubleshooting

1. Redeploy after changing Vercel environment variables.
2. Confirm `TELEGRAM_ADMIN_ID` is numeric and belongs to the account that sends commands.
3. Check `getWebhookInfo` for `last_error_message`.
4. Check Vercel function logs for `/api/contact` and `/api/telegram-webhook`.
5. Redis is required for `/add`, `/remove`, `/list`, and availability changes. Admin contact alerts still work without Redis.
