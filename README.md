# ScopePencil

Run node scripts/check.mjs before building. The Site uses D1 migrations under drizzle. Only consented pilot requests go into inquiries. The activity table records action counts, including repeat actions and potential bots. Never count requests as sales. Review requests privately through Sites data tools. Use campaign parameters via=launch, via=partner or via=share.

## Branded delivery
Run node scripts/studio.mjs /absolute/path/settings.json /absolute/path/studio.html outside the public output directory. Keep client files outside Git. Settings example

    {"name":"Example Studio","logo":"/tmp/logo.png","rate":75,"margin":40,"currency":"USD","presets":[{"title":"New page","hours":8},{"title":"Extra review","hours":2},{"title":"Product filter","hours":12}]}

Use a client-approved PNG below 1 MB. Check each preset and the print preview with the customer. Deliver privately. The standalone HTML contains internal rates and is for studio use only. Share only the print export or the email with end clients.

## Vercel deployment

The Vercel build renders the calculator and all four guides directly from the original Worker source. Same-origin POST requests to /interest and /event are forwarded to the existing public Sites backend by Vercel rewrites, so validation, consent and data storage stay in the original D1 database. No database credentials are needed. Canonical URLs point to the original site to avoid competing search listings.

Run `node scripts/check.mjs` followed by `node scripts/build-vercel.mjs`. Import this repository into Vercel using the included vercel.json. Commercial deployments require a Vercel plan allowing commercial use; review billing before deploying. The original Sites deployment is independent and remains unchanged.
