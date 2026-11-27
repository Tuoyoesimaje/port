# Setup Checklist

This checklist is for the final public setup. Placeholder values are intentionally not real, and
the portfolio will hide WhatsApp, email, or social controls until their values are supplied.

## 1. WhatsApp number

Provide the business WhatsApp number as international digits only:

```text
2348012345678
```

Do not include `+`, spaces, or hyphens. Put it in
[assets/js/site-config.js](assets/js/site-config.js) as `whatsappNumber`.

Until it is replaced, WhatsApp buttons are hidden and a clear browser-console warning is shown.

## 2. WhatsApp message wording

Provide the prefilled message you want customers to send, for example:

```text
Hello, I would like to discuss a website for my business.
```

Put it in `whatsappMessage` in
[assets/js/site-config.js](assets/js/site-config.js).

## 3. Contact email

Provide the public email address you want to receive enquiries, for example:

```text
hello@yourbusiness.com
```

Put it in `contactEmail`. Until it is replaced, the email button is hidden and a
browser-console warning is shown.

## 4. Social profiles

Provide the full profile URLs, including `https://`, for each network you use:

- X: `https://x.com/yourname`
- Threads: `https://www.threads.net/@yourname`
- TikTok: `https://www.tiktok.com/@yourname`
- GitHub: `https://github.com/yourname`

Put them in the `social` object in
[assets/js/site-config.js](assets/js/site-config.js). Networks left as `REPLACE_ME`
are removed from the footer.

## 5. Profile photo

Save the photo as `/assets/img/tuoyo.jpg`.

- Square crop
- Face centred
- At least 160 × 160 pixels
- JPG format
- Under 60 KB

Until the file is supplied, the header displays a clean `TE` initials circle. If the
photo fails to load, it automatically disappears and the initials remain.

## 6. Final domain

Provide the final website domain, for example:

```text
https://yourdomain.com/
```

Replace `REPLACE_ME.example` in:

- `siteUrl` in [assets/js/site-config.js](assets/js/site-config.js)
- Canonical, Open Graph, and Twitter URLs in [index.html](index.html)
- `robots.txt`
- [sitemap.xml](sitemap.xml)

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
