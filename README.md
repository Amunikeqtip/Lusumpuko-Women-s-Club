# Lusumbuko Women’s Club Website

Website for Lusumbuko Women’s Club in Victoria Falls. It shares the club’s story, food and cultural traditions, community work, visitor information, and donation options.

## Start the website

Requirements: Node.js 20 or later and npm 10 or later.

From the repository root:

```bash
npm install
```

Copy `web/.env.example` to `web/.env.local`, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Common commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Creates the production build. |
| `npm run start` | Serves the production build locally. |
| `npm run lint` | Runs ESLint. |

## How the website is organized

The project uses Next.js App Router, React, TypeScript, and Tailwind CSS. The root `package.json` manages the `web` workspace.

| Location | Purpose |
| --- | --- |
| `web/src/app/` | Pages, layouts, metadata, and API routes. |
| `web/src/components/` | Shared header, footer, global controls, and PayPal UI. |
| `web/src/lib/` | PayPal configuration, payment helpers, email sending, and image paths. |
| `web/src/emails/` | Donation confirmation and club notification email templates. |
| `web/public/` | Photos, videos, logos, QR code, and other public assets. |
| `web/.env.example` | Names and examples for environment settings. |

Main pages include `/`, `/about`, `/menu`, `/roots`, `/stories`, `/impact`, `/contact`, and `/donate`.

## PayPal donations

The Donate page currently uses PayPal **Hosted Buttons**. Visitors can pay with the embedded button, scan the QR code, or open the payment link. All three options use the same hosted checkout.

### Hosted Buttons settings

The hosted button settings can be overridden in `web/.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_PAYPAL_HOSTED_CLIENT_ID` | PayPal JavaScript SDK client ID for Hosted Buttons. |
| `NEXT_PUBLIC_PAYPAL_HOSTED_BUTTON_ID` | Hosted Button ID shown on the Donate page. |
| `NEXT_PUBLIC_PAYPAL_PAYMENT_LINK` | Hosted checkout link used by the QR and payment link options. |
| `NEXT_PUBLIC_PAYPAL_QR_IMAGE` | Path to the QR image under `web/public/`. Defaults to `/paypal-donate-qr.png`. |

If these are not set, the project uses the current fallback values in `web/src/lib/paypal-config.ts`. Use the environment variables when switching to another PayPal button or account.

### Optional PayPal REST API

The project also has server API routes for creating and capturing a custom PayPal order:

1. `POST /api/paypal/create-order` accepts `{ "amount": 10, "email": "donor@example.com", "name": "Optional name" }`. It validates the amount and email, then creates a USD PayPal order.
2. `POST /api/paypal/capture-order` accepts `{ "orderId": "...", "amount": 10, "email": "donor@example.com", "name": "Optional name" }`. It captures the order and attempts a donor thank-you email and a club notification email.

These REST routes are separate from the Hosted Buttons used by the current Donate page. The current page does not call these routes.

Configure the REST API with:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | PayPal REST app client ID used by the server routes. |
| `PAYPAL_CLIENT_SECRET` | Secret for the REST app. Keep it server-side; never commit it or expose it in a `NEXT_PUBLIC_` variable. |
| `PAYPAL_API_BASE` | PayPal API host. Use `https://api-m.sandbox.paypal.com` for sandbox or `https://api-m.paypal.com` for live payments. Set this explicitly for the environment you intend to use. |

The REST helper defaults to PayPal Sandbox if `PAYPAL_API_BASE` is unset. The example environment file sets the live API URL, so change it to the Sandbox URL when testing.

### Donation email settings

The REST capture route uses SMTP to send both emails. Set:

| Variable | Purpose |
| --- | --- |
| `EMAIL_HOST` | SMTP server hostname. |
| `EMAIL_USERNAME` | SMTP login name. |
| `EMAIL_PASSWORD` | SMTP password or provider app password. |
| `EMAIL_PORT` | SMTP port. Port `465` uses secure SMTP; port `587` uses STARTTLS. |
| `EMAIL_FROM` | Sender name and address shown in email. |
| `DONATION_OWNER_EMAIL` | One or more club notification addresses, separated by commas. Defaults to the club contact email. |

The mailer also accepts `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_PORT` as alternate names. Without SMTP settings, the app logs that email was skipped instead of sending it.

## Other environment settings

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata, `robots.txt`, and the XML sitemap. Use `http://localhost:3000` locally and the production domain in deployment. |

Only use `NEXT_PUBLIC_` for values that may be sent to a visitor’s browser. Never commit `web/.env.local`; environment files are ignored by Git.

## Deployment

The repository includes Vercel configuration in `vercel.json`. Add the production values for `NEXT_PUBLIC_SITE_URL`, the Hosted Buttons variables, and any REST/SMTP settings in the Vercel project’s environment settings, then redeploy.

For troubleshooting, first check the Vercel deployment logs and browser console. If the embedded PayPal button does not load, verify the Hosted Buttons client ID and button ID; the QR and payment link are fallback checkout options. If REST donations do not work, confirm that the REST client ID, secret, and API base all belong to the same PayPal environment. If emails are missing, check SMTP credentials, sender permissions, and spam folders.
