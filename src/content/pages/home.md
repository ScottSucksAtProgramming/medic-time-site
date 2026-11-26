---
title: Medic Time
description: Hands-free logging of call times, treatments, and medications. Built by an EMS provider, for EMS providers.
headline: Log call times and treatments by voice.
subhead: Your attention stays on your patient, and your documentation stays accurate. Export the full timeline when you chart.
ctaNote: 'Free during the invite-only beta. iPhone, iOS 18 or later.'
screenshot: app-screenshot.webp   # in public/; comment out to show the code-built sample call instead
# video: https://...           # link to the demo video; the section below the hero appears once set
videoCaption: Starting a call, logging a medication, and exporting the timeline.
# The voice card beside "How it works": a short exchange with Siri, in order.
voiceDemo:
  - you: Medic Time, Log Medication.
  - siri: What medication?
  - you: Fentanyl.
  - siri: What dose and route?
  - you: 100 micrograms IV.
# Export sample: shown after "How it works", with a Copy button, once exportSample is set.
exportTitle: What the export looks like
exportNote: Plain text, in order, ready to copy into your ePCR.
# Scott's real export from the app (demo data), exactly as the Share button produced it.
exportSample: |
  # 🚨 EMS Call 2025-06-19 16:02 🚨
  -------------------------------------
  ⏰ Response Time: 16:02:21
  ℹ️ Information: 16:04:30 - Delayed for train crossing.
  ⏰ On Scene: 16:09:00
  ⏰ At Patient: 16:11:02
  🩹 Treatment: 16:17:30 - IV Access 20 gauge, Left forearm.
  💉 Medication: 16:19:04 - Fentanyl 100 µg IV
  🩹 Treatment: 16:24:11 - Splinting and bleeding control, left leg.
  ⏰ From Scene: 16:32:09
  ℹ️ Information: 16:34:30 - Hospital notification. No codes.
  ⏰ At Destination: 16:43:13
  👩‍⚕️ Transfer of Care: 16:55:20 - Sandoval, RN
  ⏰ In Service: 17:10:33
---

## Who it's for

For EMTs, paramedics, and critical care crews who'd rather not reconstruct a call from memory, a glove, or the back of a tape strip.

## Why I built it

Even after nearly two decades in EMS, I still find it too easy to lose track of the details of my calls. All the solutions I tried either pulled my focus away from the call or put a device between me and my patient, so I built my own set of voice-activated Shortcuts that log call times, treatments, and medications hands-free.

My partners kept asking for them, but they were hard to set up and didn't always work as expected on their devices. Medic Time is the app version, made for anyone in EMS.

## How it works

1. **Say it.** Activate Siri, even with your phone locked, then say "Medic Time" and what you want to log: "Medic Time, Response." "Medic Time, On Scene." "Medic Time, Log Medication."
2. **It's timestamped.** "Response" starts a new call, and every event after it is added in order. When a command needs details, Siri asks, and your answers are saved with the timestamp.
3. **Export it.** Share it from your phone's share sheet, then enter it in your ePCR.

## What you get

- **Every detail, saved to the second:** Response through In Service, stamped the moment you say it.
- **Meds, treatments and notes:** Drug, dose and route, or what you did. No more writing on a glove.
- **Eyes stay on your patient:** Log from the lock screen without opening the app.
- **Works without signal:** Siri logging works in airplane mode, so dead zones don't matter.
- **Chart from one timeline:** Everything in order, ready to copy into your ePCR.
- **Private by design:** No accounts, no tracking. Your calls stay on your phone. [Read the privacy policy](/privacy/)
