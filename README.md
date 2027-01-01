# Fort Mill Crawl Space

SEO and AEO lead-generation site for crawl space encapsulation and repair in Fort Mill, Rock Hill, Charlotte, and nearby towns.

## Swap brand details

Edit `src/config/site.ts`:

- `phoneDisplay` and `phoneTel` — currently `(803) 735-6960` and `+18037356960`
- `email`
- `serviceAreas` and `towns`

## Leads

Inspection requests post to `/api/leads`. They are stored in Postgres when `DATABASE_URL` is set, and in local PGlite otherwise. Each saved lead is emailed when `RESEND_API_KEY` is set. The recipient is `LEAD_NOTIFY_EMAIL` when that variable is set, otherwise `leadNotifyEmail` in `src/config/site.ts` (`fortmillcrawlspace@gmail.com`). The sender is `LEAD_FROM_EMAIL` when set, otherwise `Fort Mill Crawl Space <onboarding@resend.dev>`. Resend's test sender only delivers to the email that owns the Resend account, so production delivery to `fortmillcrawlspace@gmail.com` needs a verified sending domain and a matching `LEAD_FROM_EMAIL`. If `LEAD_WEBHOOK_URL` is set to an `https` URL, each lead is also forwarded there. See `.env.example`.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```
