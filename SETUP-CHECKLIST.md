# Setup Checklist

This checklist is for the final public setup. Placeholder values are intentionally not real, and
the portfolio will hide WhatsApp, email, or social controls until their values are supplied.

## 1. WhatsApp number — [OWNER TO CONFIRM]

Provide the business WhatsApp number as international digits only:

```text
2348012345678
```

Do not include `+`, spaces, or hyphens. Put it in
[assets/js/site-config.js](assets/js/site-config.js) as `whatsappNumber`.

Until it is replaced, WhatsApp buttons are hidden and a clear browser-console warning is shown.

## 2. WhatsApp message wording — [OWNER TO CONFIRM]

Provide the prefilled message you want customers to send, for example:

```text
Hello, I would like to discuss a website for my business.
```

Put it in `whatsappMessage` in
[assets/js/site-config.js](assets/js/site-config.js).

## 3. Contact email — [OWNER TO CONFIRM]

Provide the public email address you want to receive enquiries, for example:

```text
hello@yourbusiness.com
```

Put it in `contactEmail`. Until it is replaced, the email button is hidden and a
browser-console warning is shown.

## 4. Social profiles — [OWNER TO CONFIRM]

Provide the full profile URLs, including `https://`, for each network you use:

- X: `https://x.com/yourname`
- Threads: `https://www.threads.net/@yourname`
- TikTok: `https://www.tiktok.com/@yourname`
- GitHub: `https://github.com/yourname`

Put them in the `social` object in
[assets/js/site-config.js](assets/js/site-config.js). Networks left as `REPLACE_ME`
are removed from the footer.

## 5. Profile photo — [OWNER TO CONFIRM]

Save the photo as `/assets/img/tuoyo.jpg`.

- Square crop
- Face centred
- At least 160 × 160 pixels
- JPG format
- Under 60 KB

Until the file is supplied, the header displays a clean `TE` initials circle. If the
photo fails to load, it automatically disappears and the initials remain.

## 6. Final domain — [OWNER TO CONFIRM]

Provide the final website domain, for example:

```text
https://yourdomain.com/
```

Replace the placeholder domain in:

- `siteUrl` in [assets/js/site-config.js](assets/js/site-config.js)
- Canonical, Open Graph, and Twitter URLs in [index.html](index.html)
- `robots.txt`
- [sitemap.xml](sitemap.xml)

For the current Netlify address, enter the full `https://your-site-name.netlify.app/` URL in
`siteUrl`. After you edit it, run:

```text
node scripts/update-site-url.mjs
```

When you later get a custom domain:

1. Change `siteUrl` in [assets/js/site-config.js](assets/js/site-config.js) to the final HTTPS URL.
2. Run `node scripts/update-site-url.mjs` and deploy the updated files.
3. Add the website to Google Search Console and complete its verification. Paste the real
   verification value into the commented meta tag in [index.html](index.html).
4. In Netlify, add the custom domain and set it as the primary domain.
5. Create a Google Business Profile if you want one.

## 8. Owner confirmations

- [OWNER TO CONFIRM] Choose how long to keep enquiries. Suggested starting point: 12 months after
  the last conversation, unless an active project still needs them.
- [OWNER TO CONFIRM] Confirm that the name, Warri location, Nigeria-wide/remote availability,
  skills, services, and Doc JS Laundry project statements on the portfolio are accurate.
- [OWNER TO CONFIRM] Confirm the current Netlify subdomain and enter it as `siteUrl`.
- [OWNER TO CONFIRM] Before reusing demo stock photos on a client site, re-check each licence and
  any model or property releases.

Upload or keep [assets/img/og-image.png](assets/img/og-image.png) at
`/assets/img/og-image.png`. It is already prepared as a 1200 × 630 sharing image.

## 7. Netlify form setup

After deploying:

1. Open the Netlify dashboard and select the site.
2. Open **Forms** and confirm that `enquiry` is detected.
3. Open **Site configuration → Notifications → Form submissions**.
4. Add an email notification and enter the email where submissions should arrive.
5. Submit one real test enquiry from the live contact form.
6. Confirm the submission appears under **Forms** and that the notification email arrives.

The form is `enquiry`, uses Netlify honeypot protection, and submits as URL-encoded form data.
