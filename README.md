# EventX

College event catalogue with six searchable events, category filters, detailed agendas and Google Forms registration. HTML, CSS and vanilla JavaScript run directly in the browser. Photos use Unsplash and fonts use Google Fonts.

## Layout and local use

- public/index.html contains the catalogue.
- public/pages holds details, About, Contact and legacy routes.
- public/css holds the theme, animation and responsive styles.
- public/js holds event data, rendering, animations and registration.
- vercel.json selects public as the output directory.
- smoke.py runs browser checks. INTEGRATION_REPORT.md records verification and remaining risks.

Run `python -m http.server 8000 --bind 127.0.0.1 --directory public` and open http://127.0.0.1:8000/. Root-relative links require HTTP. Optional tests require Microsoft Edge and `python -m pip install playwright`. Run `python smoke.py` from this directory. Internet access is needed. Tests open the registration form without submitting it.

## Registration and post-event feedback

Every Register Now link uses the public responder URL in public/js/registration.js. The participant chooses an event in Google Forms. Both forms list the six website events. No event is preselected.

Zapier watches Form Responses 1 in EVENTX ? Event Registration 2027 (Responses). Each new row triggers a Gmail confirmation to the row's email address and a separate organizer notification.

After attendance, organizers share the responder link from EVENTX ? Post Event Feedback 2027 with attendees only. Keep it out of registration confirmations and the website. No automated attendance-based distribution was verified.

The published feedback Zap watches Form Responses 1 in EVENTX ? Post Event Feedback 2027 (Responses). New or updated rows trigger Google AI Studio (Gemini), then a Python formatter and a Gmail HTML email to the organizer address configured in Zapier. The prompt requests sentiment, satisfaction, positives, problems, improvements and a short professional summary for one response. Review duplicate sends on row edits before changing trigger settings.

## Configuration

No website or Vercel environment variables are required. Keep Google Sheets, Gmail and Gemini authentication in Zapier connections. Exclude credentials, exports, response data and editor URLs from source control.

## Deployment

Production is at https://eventx-eosin.vercel.app/ from https://github.com/shrijan-v/EventX on main. Vercel uses the Other preset, root ./, output public, and no install or build command. GitHub integration redeploys main. Keep DNS unchanged unless approved.
