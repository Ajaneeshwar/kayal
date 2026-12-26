# Sagar Log

A multilingual voice logbook for waste handovers from Indian boats, covering fishing harbours and the coast across India.

Adapted for the **Sarvam Year-End Hackathon**. The project originally began as Kayal Log for the Alappuzha backwaters (HackaThoni, November 2026), and is now Sagar Log for coastal boats and fishing harbours across India.

Historical v1 deck (earlier HackaThoni edition, kept for archive): [docs/deck/kayal-log.pptx](docs/deck/kayal-log.pptx), with slide images in [docs/deck/slides](docs/deck/slides).

## Try it

Start the app locally with the instructions in [Run it](#run-it). All boats, harbours, facilities, receivers and entries below are synthetic sample data from `lib/seed.mjs`:

- Crew: choose **Sagar Rani** (`SAMPLE-IND-0101`) on the landing page, or open `/crew?boat=sagar-rani`.
- Inspector: sign in with whatever `ADMIN_PIN` is set to in your environment.
- Receiver: open `/operator` and pick a demo receiver. The codes follow the picker order: `1111` for a plant (**Harbour North STP desk**), `2222` for a suction truck (**Coastal Septic Services**, `KL-07-AB-1234`), `3333` for a pump boat and `4444` for a waste collector. These are synthetic demo codes from `lib/seed.mjs`.
- Guest: open `/boat/sagar-rani`. No sign-in is needed.

## The problem

When fishing boats return to harbour, holding-tank sewage, used engine oil, plastic, damaged nets and fishing gear can be handed off to shore collection points, suction trucks, pump boats or waste collectors. Without a simple, shared record of each handover, crews have no easy way to show where waste went, harbour receivers and trucks have no linked pickup-to-unload trail, and inspectors and coastal visitors cannot easily verify boat records.

## What it does

A crew member says what waste they emptied or handed over (sewage tank emptying, nets, fishing gear and dry/plastic waste, or used engine oil) and who took it. The handover can be at a harbour collection point, to a suction truck, a pump boat or a waste collector, or into a waste bin. Sagar Log records the vehicle number and the receiver, checks the phone's location against the known collection points, and adds the entry to the boat's public record. The crew's phone then shows a handover code and a QR code. The plant, truck or collector that took the waste confirms it on their own phone.

The crew can speak Malayalam, Tamil, Hindi or another Indian language, and they hear the reply in the language they spoke. They can also type. Recording takes one tap to start and one tap to send. After an entry is saved, the crew can add a receipt or slip photo to it, or tap Fix to correct a misheard quantity. The crew can also ask where to empty waste, and the reply names the open collection points that take it, with directions when the phone shares its location.

The screens open in English. Every page has a language switch for English, Malayalam, Tamil, Hindi, or English with Malayalam beside it, and it remembers the choice.

| Screen | Path | For | What happens |
| --- | --- | --- | --- |
| Landing and sign-in | `/` | Everyone | The product in one view, with Crew, Receiver, Inspector and Guest doors. |
| Crew page | `/crew` | Boat crew, on a phone | Speak or type a handover, hear the reply, add a receipt photo, fix the quantity and show the handover code. See past entries and the boat's QR codes. |
| Receiver page | `/operator` | Receivers, on a phone | Treatment plants, suction trucks, pump boats and waste collectors sign in, scan or type the handover code, and mark it received or not received. Plants also record trucks that unload there. |
| Boat record | `/boat/<id>` | Guests & visitors, on a phone | A certificate with a green, amber or red seal, the boat's log, and a form to report dumping with a photo. Reached by QR code. |
| Dashboard | `/dashboard` | Inspectors, on a laptop | Map, boats by urgency, live log, truck custody, visitor reports, QR stickers, CSV export and Call owner. |

<img src="docs/screens/landing-desktop.png" alt="Historical v1 landing screenshot showing the original layout" width="100%">

Historical v1 screenshot — showing the original layout and live boat-record flow.

Each entry gets one of four proof levels, from weakest to strongest. The seal is the boat's sewage status, not the proof badge on an individual entry. The seal column below applies to sewage entries within the configured overdue window (`OVERDUE_DAYS`, 90 days by default), excluding withdrawn and disputed entries. Solid-waste entries do not determine the seal.

| Level | Meaning | Boat record seal |
| --- | --- | --- |
| Declared | The crew said it. Nothing else confirms it. Handovers into a waste bin stay at this level. | Amber Declared only, unless another qualifying sewage entry has stronger proof. |
| Location | When the crew logged it, the phone was at an open collection point that takes this kind of waste. | Green Verified. |
| Receipt | A photo backs the entry. At a collection point, the location matched and the photo was read as a receipt. For a truck, pump boat or collector, the photo shows the operator's slip or the vehicle's number plate. | Green Verified. |
| **Confirmed** | The receiver confirmed on their own phone at `/operator` that they got the waste, within 3 days of the entry. | Green Verified, not a separate Confirmed seal. |

If there is no qualifying sewage entry within the window, the seal is red Overdue, even if an older entry has Location, Receipt or Confirmed proof.

If the receiver says the waste never reached them, the entry is marked Disputed. It drops to Declared, the boat's record shows the receiver's answer, and the entry no longer counts toward the boat's seal.

On the dashboard, an inspector can:

- See the truck chain of custody: for each suction truck and pump boat, the litres it confirmed picking up from boats over the last 30 days against the litres plants recorded it unloading. A gap is flagged.
- Withdraw an entry with a reason. The entry stays on the record, marked Withdrawn, and stops counting toward the seal.
- Add boats, collection points and receivers, and mark plants open or closed.
- Print a QR sticker for each boat and export the boat list as CSV.
- Review visitor reports. A vision model served by Sarvam (`gemma4`, an open-weight model hosted on Sarvam) describes each report photo and says whether it looks like waste in the water.
- Tap **Call owner** for a boat that is due or overdue. Sarvam Voice Agents phones the owner with a reminder in Malayalam or English.

## Demo in three steps

1. On Crew, pick **Sagar Rani** and log a holding-tank handover to the demo suction truck. For example: “A septic truck, KL-07-AB-1234, took 300 litres.” Keep the six-character handover code shown after saving.
2. At `/operator`, choose **Coastal Septic Services** and sign in with demo code `2222`. Type the handover code or scan the crew's QR code, check the quantity and choose **Confirm received**. The matching receiver can confirm within 72 hours of the entry.
3. Open `/boat/sagar-rani` and the inspector dashboard. The entry now has Confirmed proof; the recent handover qualifies for the green Verified seal. Both pages refresh after the confirmation. Sagar Rani may already have a green seal from another sewage entry, so check the entry's proof badge as well.

## Screenshots (historical v1 UI)

These screenshots are from the original v1 release and illustrate the workflow; run the app locally to view the Sagar Log coastal fishing-boat UI and sample data.

<table>
  <tr>
    <td valign="top" align="center">
      <img src="docs/screens/crew-phone.png" alt="Historical v1 crew page with voice logging controls" width="260">
      <p>Log waste by voice.</p>
    </td>
    <td valign="top" align="center">
      <img src="docs/screens/boat-record-phone.png" alt="Historical v1 public boat record with its verified seal" width="260">
      <p>Public boat record.</p>
    </td>
    <td valign="top" align="center">
      <img src="docs/screens/crew-past-entries-phone.png" alt="Historical v1 crew history panel showing past entries" width="260">
      <p>Crew’s past entries.</p>
    </td>
  </tr>
  <tr>
    <td valign="top" align="center">
      <img src="docs/screens/crew-proof-photo-phone.png" alt="Historical v1 crew page showing a slip photo raising proof to Receipt" width="260">
      <p>A slip photo raises the proof to Receipt.</p>
    </td>
    <td valign="top" align="center">
      <img src="docs/screens/operator-confirm-phone.png" alt="Historical v1 receiver confirmation screen" width="260">
      <p>The receiver checks the handover.</p>
    </td>
    <td valign="top" align="center">
      <img src="docs/screens/operator-confirmed-phone.png" alt="Historical v1 confirmed handover screen" width="260">
      <p>Handover confirmed.</p>
    </td>
  </tr>
</table>

<img src="docs/screens/overdue-record-desktop.png" alt="Historical v1 overdue boat record screenshot" width="100%">

Overdue record — the boat’s status, last-entry proof and intact record (v1 screenshot).

<img src="docs/screens/dashboard-desktop.png" alt="Historical v1 inspector dashboard screenshot" width="100%">

Inspector dashboard — the live map, weekly activity and recent waste handovers (v1 screenshot).

<img src="docs/screens/qr-sticker-desktop.png" alt="Historical v1 printable boat sticker screenshot" width="100%">

QR sticker — a printable link to a boat’s public waste record (v1 screenshot).

## How it works

One voice entry, from the microphone to a confirmed record:

1. The crew member speaks into the phone. The browser records the audio.
2. Sarvam `saaras:v4` turns the speech into text in the language spoken, and into English. Typed text in another language goes through `sarvam-translate:v1`.
3. `gemma4` (an open-weight model served by Sarvam) reads the English sentence and returns the kind of waste, the handover method, the quantity, the vehicle number, the receiver and the place.
4. For a collection point, the server compares the phone's position with the known collection points, taking open or closed status into account.
5. If the crew adds a receipt or slip photo, `gemma4` (vision model served by Sarvam) reads it.
6. The server sets the proof level: Declared, Location or Receipt.
7. The server stores the entry with a six-character handover code. Each record holds the SHA-256 hash of the record before it, so a later edit breaks the chain and shows.
8. Sarvam `sarvam-translate:v1` translates the English reply into the language the crew spoke, and Sarvam **Bulbul v4 Flash** (`bulbul:v4-flash`) speaks the reply.
9. The receiver scans the QR code on the crew's phone, or types the handover code, at `/operator`. Their answer is added to the same chain. Received raises the entry to Confirmed. Not received marks it Disputed.
10. Visitors see the entry on the boat record. Inspectors see it on the dashboard, along with the truck custody totals.

The **Call owner** reminder runs separately. The server writes the reminder from the boat's pump-out status and an open sewage collection point, `sarvam-translate:v1` translates it into Malayalam, and Sarvam Voice Agents places the call.

```mermaid
flowchart LR
    A[Crew voice in browser] --> B[saaras:v4<br/>speech to text]
    B --> C[gemma4 served by Sarvam<br/>kind, method, vehicle, receiver]
    P[Phone location] --> D[Proof level]
    R[Receipt or slip photo] --> E[gemma4 vision served by Sarvam<br/>reads photo]
    C --> D
    E --> D
    D --> F[Hash-chained log]
    F --> G["sarvam-translate:v1<br/>reply in the crew's language"]
    G --> H[bulbul:v4-flash<br/>spoken reply]
    F --> K[Handover code and QR]
    K --> O["Receiver at /operator<br/>received or not received"]
    O -->|Confirmed or Disputed| F
    F --> I[Boat record and dashboard]
    I --> V[Sarvam Voice Agents<br/>Call owner reminder]
```

## Focus areas

- **Coastal harbour operations**: built around fishing-boat waste handovers between boats, harbour collection points, suction trucks, pump boats and collectors.
- **Voice & Indian languages**: crews speak Malayalam, Tamil, Hindi or another Indian language and hear the reply back via Sarvam (`saaras:v4`, `sarvam-translate:v1`, `bulbul:v4-flash`). Screens offer English, Malayalam, Tamil, Hindi, or English with Malayalam side by side.
- **Physical-world verification**: phone location, receipt/slip photos, number-plate checks, handover QR codes, boat stickers and truck pickup-vs-unload reconciliation tie digital records to physical handovers.

## Tech stack

| Part | Choice |
| --- | --- |
| Frontend | Vite, React, TypeScript, Tailwind CSS v4, Motion, React Router. In `web/`. |
| Backend | Node.js 22 or later. One small server, `server.mjs`, with no dependencies. |
| Data | One JSON file plus photo files. Each record is chained to the previous one by a hash. |
| Voice and AI | Powered by Sarvam: `saaras:v4` (speech to text), `sarvam-translate:v1` (translation), `bulbul:v4-flash` / Bulbul v4 Flash (text to speech), `gemma4` (open-weight vision model served by Sarvam for structured extraction, receipt photos and visitor report photos), and Sarvam Voice Agents (owner reminder call). |
| Map | Leaflet with OpenStreetMap. |
| Fonts | Fraunces, Inter and the Anek family for Malayalam, Tamil, Devanagari, Bangla and Odia, bundled from npm. |

## Run it

You need Node.js 22 or later and a Sarvam API key.

```bash
cp .env.example .env        # then set SARVAM_API_KEY and ADMIN_PIN
(cd web && npm install && npm run build)
npm start                   # runs node server.mjs
```

The server prints `Sagar Log is running at http://127.0.0.1:3000`. It serves the built frontend from `web/dist`.

Environment variables, set in `.env` or the shell:

| Variable | What it does | Default |
| --- | --- | --- |
| `SARVAM_API_KEY` | Key for the Sarvam calls. Without it, voice logging fails. | None |
| `ADMIN_PIN` | The shared inspector PIN. If empty, inspector writes need no PIN. | Empty |
| `PUBLIC_URL` | Public HTTP(S) base URL used for QR codes and printed links. | Browser origin |
| `PORT` | Port the server listens on. | `3000` |
| `HOST` | Address the server listens on. | `127.0.0.1` |
| `DATA_DIR` | Where the JSON data and uploaded photos are stored. | `data/` in the repository |
| `SARVAM_TIMEOUT_MS` | Deadline for each Sarvam request, in milliseconds. | `40000` |
| `BODY_TIMEOUT_MS` | Deadline for receiving a JSON body, in milliseconds. | `40000` |
| `OVERDUE_DAYS` | Days after which a boat with no sewage entry counts as overdue. | `90` |
| `SAMVAAD_API_KEY` | Optional. Sarvam Voice Agents key for the Call owner reminder. | None |
| `SAMVAAD_ORG_ID` | Optional. Sarvam Voice Agents organisation. | None |
| `SAMVAAD_WORKSPACE_ID` | Optional. Sarvam Voice Agents workspace. | None |
| `SAMVAAD_APP_ID` | Optional. The voice agent app that makes the call. | None |
| `SAMVAAD_APP_VERSION` | Optional. Version of that app, a whole number from 1. | None |
| `SAMVAAD_CONNECTION_ID` | Optional. The telephony connection for outbound calls. | None |
| `SAMVAAD_AGENT_NUMBER` | Optional. The phone number the call comes from. | None |
| `REMINDER_CALL_TO` | Optional. The number the reminder calls, in `+91…` form. | None |
| `REMINDER_OWNER_NAME` | Optional. The name the voice agent greets. | `boat owner` |

Call owner works only when `REMINDER_CALL_TO` and all the `SAMVAAD_*` variables are set. Without them, the rest of the app runs as normal.

Tests in `test/` cover proof rules and log integrity, server routes, receiver confirmation and custody, sample data, boat search and CSV export, entry-place rendering, and select-option navigation:

```bash
npm test
```

To reset the demo data, stop the server and run `npm run reseed` (or `scripts/reseed`). It backs up the database inside `DATA_DIR` and removes it, and the next start loads fresh sample data.

Phones need an https link to allow the microphone and location.

## API

- All routes take and return JSON, except the live event stream. Errors look like `{"error":"..."}`.
- Crew log with `POST /api/log`. Anyone reads public records with `GET /api/state` and `GET /api/boats/:boatId`.
- Receivers confirm with `POST /api/log/:entryId/confirm`, signed in with their operator code.
- Inspector writes need the shared PIN in the `x-admin-pin` header.

Every route is described in [docs/API.md](docs/API.md).

## What is next

- Real sign-in: phone OTP for crews and receivers, and government accounts for inspectors.
- An offline queue, so the crew can log offshore without signal and sync when back at harbour.
- Plant-side intake records, so each plant keeps its own log of what it received.
- A native Malayalam speaker to check every updated line.
- Live verification of `sarvam-105b` (with reasoning disabled) for text-only extraction, keeping `gemma4` only for image inputs.

## Historical references

The earlier v1 context and press links are archived in [docs/PITCH.md](docs/PITCH.md) and [docs/deck/news/SOURCES.md](docs/deck/news/SOURCES.md). They describe the original HackaThoni edition, not India-wide coastal fishing-boat regulations.
