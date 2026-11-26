# kelvinbui.vercel.app

Kelvin Bui's personal site: case studies, resume, photo and film, fitness, and coffee.

Built with Next.js (App Router), hosted on Vercel, with Supabase and Gmail handling the contact form.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in what you have; the site runs without it
npm run dev                  # http://localhost:3000
```

## Where things live

| What | Where |
| --- | --- |
| Homepage stats, case cards, side quests | `src/content/home.ts` |
| Case study copy | `src/content/cases.ts` |
| Resume, Polaroids along the line | `src/content/resume.ts` |
| Gallery items (add a `vimeo` ID to embed a full film) | `src/content/gallery.ts` |
| Email addresses, social links, resume PDF | `src/content/site.ts` |
| Photos, clips, posters | `public/media/` |
| Resume PDF | `public/files/Kelvin_Bui_Resume.pdf` |
| Colors, type, buttons | `src/app/globals.css` (tokens at the top) |

## Contact form

`POST /api/contact` validates the message, saves it to Supabase, and emails it.
Photo and video inquiries go to the production inbox; everything else to the main one.

1. **Supabase:** run `supabase/contact_messages.sql` in the SQL editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
2. **Email:** turn on 2-Step Verification for the Gmail account, create an App Password, then set `GMAIL_USER` and `GMAIL_APP_PASSWORD`.

Either one works on its own. With neither set, the form shows an error and asks people to email directly.

## Motion and accessibility

- Videos load only near the viewport and play only while visible.
- "Pause motion" in the top bar stops the logo strip, tape, videos, and scroll effects, and remembers the choice. `prefers-reduced-motion` is respected too.
- Pop-ups close with the X, a click outside, or Escape, keep focus inside, and return it afterward.
