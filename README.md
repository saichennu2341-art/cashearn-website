# CashEarn website

The public website at [cashearn.co.in](https://www.cashearn.co.in/) shows the Android app in private testing for India. The planned launch date is January 15, 2027.

## Run and verify

Use Node.js with npm. Run `npm ci`, `npm run lint` and `npm run build`. Start the production build with `npm start`. Check the home, privacy and terms routes on desktop and a narrow mobile viewport. The Home, Tasks and Wallet buttons switch between demonstration screens. “Save the date” downloads an all-day calendar entry for the planned launch.

## Launch checklist

- Update the planned date in the homepage, metadata and calendar together if it changes.
- Once the Play listing is available to the public, verify the listing belongs to CashEarn and replace the planned-launch call to action with its public URL.
- Publish approved pricing, refund terms, retention periods, operator contact and a working external account-deletion route before opening registration.
- Update statements about earning campaigns, withdrawals and providers only after approval and end-to-end verification.
- Keep demonstration data out of claims about actual earnings. Check all three previews, the calendar, legal links and security headers on the public domain after deployment.

The app screenshots, launcher icon and typeface are served locally. The font license is in `public/product/OFL.txt`.
