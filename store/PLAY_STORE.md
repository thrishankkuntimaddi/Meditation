# Google Play — Meditation by Poelys

Everything needed to fill in the Play Console for `com.thrishank.meditation`.

## Files

| What | File |
|---|---|
| App bundle (upload this) | `release/play/Meditation-<version>-PlayStore.aab` (built locally, not committed) |
| App icon 512×512 | `store/icon-512.png` |
| Feature graphic 1024×500 | `store/feature-graphic-1024x500.png` |
| Phone screenshots 1080×1920 | `store/screenshots/1-home.png` … `4-session.png` |

## Links

| Field | URL |
|---|---|
| Privacy policy | https://thrishankkuntimaddi.github.io/Meditation/privacy.html |
| Terms of service | https://thrishankkuntimaddi.github.io/Meditation/terms.html |
| Account deletion (Data safety → "Delete account URL") | https://thrishankkuntimaddi.github.io/Meditation/delete-account.html |
| Website | https://thrishankkuntimaddi.github.io/Meditation/ |
| Support email | poelysproducts@gmail.com |

These pages go live once this commit is pushed to `main` (the *Deploy web app* workflow publishes them).

## Store listing

**App name** (≤30): `Meditation: Breathe & Focus`

**Short description** (≤80):
`Calm your mind with guided box & triangle breathing, bells and daily reminders.`

**Full description** (≤4000):

```
A calmer mind, a few minutes a day.

Meditation is a quiet, distraction-free space to breathe, sit and reset. There are no ads, no feeds and no sign-up wall. Open it, press Begin, and breathe.

BREATHE TO RELEASE STRESS
• Box breathing (4·4·4·4): inhale, hold, exhale, hold. Used to stay calm under pressure.
• Triangle breathing: inhale, hold, exhale. A simple rhythm for beginners.
• Relaxing 4-7-8, Coherent 5·5, Calming 4·6 and Energizing breaths
• A soft breathing orb shows when to inhale, hold and exhale, with a countdown for every step
• Sessions from 1 to 10 minutes

MEDITATE WITH GENTLE BELLS
• Ready-made Morning, Evening, Night and Silent sit sessions, or build your own
• Mix phases: guided breathing, interval bells, or pure silence
• Warm, synthesized bells (Crystal, Bowl, Chime) mark the start, each phase and the end
• Eyes-closed mode dims the screen; "hold to end" prevents accidental stops

STEADY EMOTIONS, BUILD A HABIT
• One gentle daily reminder at the time you choose, plus an optional breathing break
• Choose the tone: Gentle, Encouraging or Disciplined
• Reminders are skipped on days you've already practised, and never interrupt a session
• Track your streak, weekly minutes and full history in Journey

TRULY FOCUSED
• Turns on Do Not Disturb during a session (alarms still ring) and restores it afterwards
• Keeps the screen awake while you practise
• Optional free account syncs your practice to your other devices and silences them while you meditate

PRIVATE BY DESIGN
• No account needed: everything stays on your phone
• No ads, no tracking, no analytics
• Delete your data or account at any time, right in the app

Light, dark and system themes. Works offline.

Meditation is for general wellbeing and relaxation and is not medical advice. Breathe comfortably and stop if you feel dizzy.

Powered by Poelys · poelysproducts@gmail.com
```

**Category:** Health & Fitness · **Tags:** Meditation, Breathing, Relaxation, Mindfulness, Sleep

## App content answers

**Privacy policy:** URL above.

**Ads:** No, the app contains no ads.

**App access:** "All functionality is available without special access." Sign-in is optional; the app works fully without an account.

**Content rating questionnaire:** Category *Reference, News or Educational* or *All other app types*. Answer **No** to violence, sexuality, language, controlled substances, gambling, user-generated content sharing and location sharing. Expected rating: Everyone / PEGI 3.

**Target audience:** 18 and over (or 13+). Don't select under-13 age groups; the app isn't designed for children.

**Health apps declaration:** Choose *Health & fitness → Meditation / mindfulness / stress management*. It is **not** a medical device and does not collect health data.

**Data safety form:**

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **Yes** (only when the user creates an optional account) |
| Is all user data encrypted in transit? | **Yes** |
| Do you provide a way for users to request that their data is deleted? | **Yes**: in-app, plus the delete-account URL |
| Personal info → **Email address** | Collected, not shared. Purpose: *Account management*. Optional (users can use the app without an account). |
| Personal info → **Name** | Collected, not shared. Purpose: *App functionality*. Optional. |
| Personal info → **User IDs** | Collected, not shared. Purpose: *Account management, App functionality*. Optional. |
| App activity → **Other user-generated content** (presets) | Collected, not shared. *App functionality*. Optional. |
| App activity → **Other actions** (meditation session history) | Collected, not shared. *App functionality*. Optional. |
| Device or other IDs | Collected (a random per-install device ID used for multi-device sync), not shared. *App functionality*. Optional. |
| Data processed ephemerally? | No |
| Everything else (location, financial, health & fitness, messages, photos, audio, files, calendar, contacts, web history, diagnostics) | **Not collected** |

Firebase is a *service provider* acting on our behalf, so this counts as "not shared".

**Permissions:** No special declarations are needed. Exact alarms are removed from the manifest; Do Not Disturb access is granted by the user in system settings.

**Government app / financial features / news:** No.

## Upload steps (first release)

1. Play Console → **Create app** → name *Meditation: Breathe & Focus*, App, Free.
2. Complete **App content** (above) and **Store listing** (text and graphics above).
3. **Testing → Internal testing → Create release** and upload the `.aab`. Accept **Play App Signing**: Google keeps the app-signing key, and your upload key signs uploads.
4. New personal developer accounts must run a **closed test with at least 12 testers for 14 days** before production. Add testers' emails, share the opt-in link, then apply for production.
5. **Production → Create release**, upload the same or a newer `.aab`, then roll out.

## Signing

The upload key lives **outside the repo** in `~/Poelys-keys/`:

- `meditation-upload.jks`: the keystore
- `meditation-upload.env`: passwords (`source` it before building)

Back up that folder (for example to a password manager or an encrypted drive). If you lose it, you can ask Google Play support to reset the upload key, but that takes days.

Build a new bundle:

```bash
source ~/Poelys-keys/meditation-upload.env
export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home
# bump "version" in package.json first; versionCode is derived from it (2.2.0 → 20200)
npm run android:aab   # → android/app/build/outputs/bundle/release/app-release.aab
```
