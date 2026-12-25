# Samuka.dev portfolio

Run `npm ci` and `npm run dev` to start the React/Vite site. Portfolio translations are in `src/locales`.

## Contact form

Copy `.env.example` to `.env.local` for local development and set these server-side variables.

- `RESEND_API_KEY` is a Resend API key with sending access.
- `CONTACT_FROM_EMAIL` is the sender address on your [verified Resend domain](https://resend.com/docs/dashboard/domains/introduction).
- `CONTACT_TO_EMAIL` is the inbox that receives messages. The example uses the portfolio's existing contact address.

For a local test before verifying a domain, set `CONTACT_FROM_EMAIL=onboarding@resend.dev` and set `CONTACT_TO_EMAIL` to the email address on your Resend account. For production, use a sender on a domain you verify in Resend. You can keep a Gmail address as the recipient. [Resend testing guidance](https://resend.com/docs/guides/neon-integration)

Run `npm run dev` or `npm run build` followed by `npm run preview` to try the form locally. The form posts to `/api/contact`, and replies go to the visitor's email address.

For production on Vercel, use the Vite framework preset and add the same three variables to the project's environment before deploying. Vercel serves `api/contact.js` as a [Node.js function](https://vercel.com/docs/functions/runtimes/node-js). For another host, serve the same handler through a server-side `POST /api/contact` route.
