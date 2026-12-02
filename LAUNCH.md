# Going live: launch checklist

What to do once the clinic says **yes** to the website.

---

## Step 1: Collect content from the clinic

The website cannot go live with placeholders. Ask the clinic for:

| # | Item | Why |
|---|---|---|
| 1 | **Logo file** (SVG/PNG, from whoever designed the visiting card) | Replaces the recreated logo |
| 2 | **Professional photo of Dr. Neha** | Home and About pages |
| 3 | **4–6 clinic photos** (reception, treatment room, sterilisation, equipment) | About page photo slots |
| 4 | **Real patient reviews**, with permission to publish (or approval to show first names only) | Replaces the DEMO testimonials. Never publish invented reviews |
| 5 | **Qualifications / registration** (e.g. BDS, MDS, Dental Council registration no.), only what she wants shown | About page |
| 6 | **Google Business Profile review link** (Google Maps → clinic → Share → copy link) | "Read our reviews" buttons |
| 7 | **Email address** and **Instagram/Facebook** links (optional) | Contact page and footer |
| 8 | **Written approval of the treatment pages' medical text** | Medical content must be approved by the dentist |
| 9 | **Domain name choice** (see Step 3) | The website address |

Send these to Claude (or your developer). They are swapped into the code, pushed to GitHub,
and the Vercel preview updates automatically for the clinic to review.

---

## Step 2: Decide who owns the accounts

Agree this with the client **before** launch:

- **Recommended:** the **domain is registered in the clinic's name**, with the clinic's email address.
  If you ever stop working together, they still own their address.
- **Hosting:** either (a) you keep it in your Vercel/GitHub account and charge a yearly maintenance fee,
  or (b) you transfer the GitHub repository and the Vercel project to the clinic's own accounts.
  Write down which one you agreed.

---

## Step 3: Buy the domain

- Buy from a registrar such as **GoDaddy, Hostinger, Namecheap, BigRock** or directly in Vercel
  (Project → Settings → Domains → Buy).
- Good options: `drnehadental.com`, `drnehadeswal.com`, `dentalclinicdrneha.in`, plus a local name (e.g. `…najafgarh.com`).
- Typical cost: around ₹100–1,500 per year for `.in`, ₹800–1,500 per year for `.com`. Check the **renewal** price, not just the first-year offer.

---

## Step 4: Choose a hosting plan suitable for a business

> ⚠️ Vercel's free **Hobby** plan is for **personal, non-commercial** projects only.
> A clinic website is commercial, so for the live site use one of these:

| Option | Cost | Effort |
|---|---|---|
| **Vercel Pro** | ~US$20/month | Easiest. Same project, just upgrade the plan |
| **Netlify** or **Cloudflare Pages** | Free tier allows commercial sites | Small one-time setup change; ask Claude to prepare the project for it |

Check each provider's current pricing and terms before deciding.
Include the hosting cost in your quote to the client, or have the client pay for it directly.

---

## Step 5: Connect the domain (on Vercel)

1. Vercel → your project → **Settings → Domains** → type the domain (e.g. `drnehadental.com`) → **Add**.
   Add the `www.` version too and let Vercel redirect one to the other.
2. Vercel shows the **DNS records** to create (usually an **A record** for the root domain and a **CNAME** for `www`).
3. Log in to the domain registrar → **DNS settings** → add exactly the records Vercel shows. Delete any old
   "parking" A/CNAME records for the same names.
4. Wait for the domain to show **Valid Configuration** in Vercel (minutes, sometimes up to 24–48 hours).
   HTTPS (the padlock) is set up automatically.

(Netlify and Cloudflare Pages have an equivalent "Custom domain" screen with similar steps.)

---

## Step 6: Final code updates (Claude / developer)

- Set `SITE_URL` in `lib/site.ts` to the real domain.
- Set `googleReviews` in `lib/site.ts` to the clinic's real review link.
- Replace placeholders: logo, portrait, clinic photos, testimonials, qualifications.
- Remove the "DEMO" labels once real reviews are in.
- Push to GitHub; the live site updates automatically.

---

## Step 7: After launch (same day)

1. **Test on a phone:** every page, WhatsApp button, Call button, appointment form → WhatsApp, map, directions.
2. **Google Search Console** (search.google.com/search-console): add the domain, verify it (Vercel/registrar DNS),
   and submit `https://YOUR-DOMAIN/sitemap.xml`.
3. **Google Business Profile:** add the new website address to the clinic's profile. This matters a lot for local search.
4. Add the website link to the clinic's WhatsApp Business profile, Instagram bio and visiting card.

---

## Ongoing changes

Any future change (new photo, holiday hours, new service) follows the same flow:
edit, push to GitHub, and the website updates within about a minute. Clinic data lives in `lib/site.ts`;
services and treatment text live in `lib/services.ts`.
