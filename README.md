# Sharvika & Mayank — Wedding Invitation & RSVP

A mobile-first, two-page wedding invite for GitHub Pages. The first page is the supplied invitation artwork; the RSVP page follows the approved sage-green, burgundy, mustard-gold and cream design. Responses are written to a private Google Sheet using Google Apps Script.

## What is included

- `index.html`, `styles.css`, `script.js` — responsive invitation and RSVP website.
- `assets/invitation.jpg` — first-page invitation artwork.
- `google-apps-script/Code.gs` — Google Sheets submission endpoint and automatic dashboard.
- `config.js` — paste the deployed Apps Script Web App URL here.

## 1. Create the private Google Sheet

1. Sign in to the Google account that should own the guest responses.
2. Create a new Google Sheet. Keep its sharing setting **Restricted**; do not publish it.
3. Open **Extensions → Apps Script**.
4. Replace the editor contents with `google-apps-script/Code.gs` from this project and save.

The script automatically creates an `RSVP Responses` tab and a `Dashboard` tab. The dashboard shows total responses, yes/no responses and the total number of guests attending. Guests do not receive access to the spreadsheet.

## 2. Deploy the RSVP endpoint

1. In Apps Script, choose **Deploy → New deployment**.
2. Select **Web app**.
3. Set **Execute as: Me**.
4. Set **Who has access: Anyone** so invited guests can submit without signing in.
5. Deploy and authorize it. Copy the Web app URL ending in `/exec`.
6. Open `config.js` and paste the URL between the quotes as the `endpoint` value.
7. Save and upload the updated `config.js` to GitHub.

Keep the Google Sheet itself Restricted. Only the web endpoint is public for receiving submissions.

## 3. Publish free on GitHub Pages

1. Sign in to GitHub and create a **new public repository** named `sharvika-mayank-rsvp` (or another name you prefer).
2. Upload the contents of this project folder to the repository root. Do not upload only the ZIP file.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. After GitHub Pages finishes publishing, the site address will be `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## 4. Test before sharing

- Open the live page on a phone and tap the RSVP link below the invitation artwork.
- Submit a test response and confirm it appears in `RSVP Responses`.
- Confirm the `Dashboard` totals update. Delete the test row afterwards.
- Test both attendance options and the guest counter (minimum 1, maximum 10).

## Important notes

- GitHub Pages is free for a public repository and hosts only the website files; it does not store RSVP data.
- The Google Sheet remains private. The Apps Script Web App must be accessible to anyone to accept guest submissions.
- The form uses `no-cors`, so the browser cannot inspect the Apps Script response body. Verify the first test response in the sheet before sending the link to guests.
- The honeypot field is basic spam deterrence, not strong authentication or rate limiting. Avoid collecting sensitive personal information.
- Download responses from Google Sheets using **File → Download → Microsoft Excel (.xlsx)** whenever you need an Excel copy.
