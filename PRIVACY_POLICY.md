# Privacy Policy for Onus

_Last updated: 2026-12-07_

Onus ("the app") is a workout tracking app for iPhone and Apple Watch. This
policy describes what data the app accesses and how it is used.

## Summary

Onus does not collect, transmit, or sell any of your data to us or to any
third party. All workout data is created and stored on your device, syncs
only between your own iPhone and Apple Watch, and is backed up (if you have
iCloud enabled) only to your own private iCloud account — never to a server
we operate. The app contains no analytics, no advertising, and no
third-party tracking of any kind.

## Data Onus Stores

Workouts, exercises, programs, and personal records you create are stored
locally on your device using Apple's SwiftData framework. This data is never
uploaded to any server operated by us or any third party. If you delete the
app, this data is deleted with it (unless you have an Onus iCloud backup, see
below, or iCloud device backups enabled at the iOS level). If Onus can't open
this data, it sets the files aside on your device instead of erasing them;
they are deleted along with the app.

Onus also stores a small number of app preferences (e.g. your chosen weight
unit, appearance setting, and rest-timer defaults) locally using
`UserDefaults`, Apple's standard on-device settings storage. If iCloud is
available, these preferences are included in your iCloud backup (see below) so
they can be restored. They are not sent anywhere else.

If you answer the optional training questions (during setup or from Home's
**Personalize Your Weights** card) or change an answer in **Settings →
Training Profile**, Onus stores your answers the same way: your experience, goal, days
per week, workout length, equipment (and, if you train with dumbbells, your
heaviest pair), your age range, and, only if you provide them, your sex,
bodyweight, whether you have an injury or limitation, and recent sets of
lifts you know. Every question starts with an answer selected, so the age
range is stored as 18–39 unless you choose another. If you skip the questions
during setup, no answers are stored then. Onus uses your answers on your
device only, to recommend programs, suggest starting weights, and tune how
Suggestions progress. Starting weights can also draw on your logged workouts;
when you apply them, Onus saves the answers and the strength estimates they
were based on. Like your other preferences, all of this is included in your
iCloud backup, including any sex or bodyweight answer filled in from Apple
Health (see HealthKit below), and is never sent anywhere else.

Onus stores the date your free trial started in your device's Keychain so
reinstalling doesn't restart it; it contains no personal information and
never leaves your device, except in your own encrypted device backups.

## Exports

From **Settings → Data → Import/Export Data** you can export your workout
history as a CSV file, or programs and workouts as a file to share. When you
export your workout history or programs, the file goes only where you choose
to send it. Program files you import are read on your device.

## Apple Watch Sync

If you use the Onus Watch App, your active workout and program data are
synced directly between your iPhone and Apple Watch using Apple's
WatchConnectivity framework. This is a direct, on-device connection between
your own paired devices — it does not pass through any external server. The
Watch keeps a copy of your active programs, and of any workout in progress or
not yet sent to your iPhone, on the Watch itself.

## iCloud Backup

Onus automatically saves a private, compressed backup of your programs,
workouts, history, and settings to your iCloud Drive within seconds of
finishing, editing, or deleting a workout, within about a minute of other
changes, and when you leave the app. It keeps your newest 3 backups, plus one
from each of the last 7 days and each of the last 4 weeks. You can also trigger
a backup or restore from a previous one manually from **Settings → Data →
Import/Export Data → iCloud Backup**.

This backup is written to your own private iCloud account using Apple's
iCloud APIs — it is never sent to a server operated by us, and no one else
(including us) can access it. It is governed by Apple's iCloud terms and your
device's iCloud storage. You can turn off iCloud for Onus, or delete any
backup, at any time in **Settings → [your name] → iCloud → Apps Using
iCloud** on your iPhone. Restoring from a backup replaces your current settings
and anything also in the backup with the saved versions. Anything that isn't in
the backup stays on your device.

## HealthKit

With your permission, Onus reads the following from Apple Health:

- Heart rate (to display during a workout)
- Active energy burned (to display calories burned during a workout)
- Body mass (used to estimate calories burned when the Watch doesn't supply a
  measured value, an estimate clearly labeled "Estimated" in the app, and to
  pre-fill the bodyweight answer when you first answer the training questions
  from Home's **Personalize Your Weights** card)
- Biological sex (used to choose the male or female figure on the muscle map,
  which you can change in **Settings → Training Profile → Body Map**, and to
  pre-fill the sex answer when you first answer the training questions from
  that card)

The Onus Watch App reads only heart rate and active energy burned.

With your permission, Onus writes completed workouts, with their active
energy burned, to Apple Health so they appear alongside your other activity
data.

You can review or revoke Onus's Health access at any time in
**Settings → Privacy & Security → Health → Onus** on your iPhone. Onus keeps
each workout's average heart rate and active calories with that workout's
history on your device, and includes them in your iCloud backup if you use one.
This information stays in your own device and private iCloud storage, and is
never sent to us, shared with any third party, or stored in any public or
shared database.

## Notifications

Onus asks for permission to show local notifications so the rest timer can
alert you with a sound when it ends, and so a timed circuit can tell you when
it pauses, even if you've left the app. These are local, on-device
notifications only — Onus does not use push notifications and no
notification content is sent to us or anyone else. You can revoke this
permission at any time in **Settings → Notifications → Onus** on your iPhone.

## Purchases

Onus is free to try for 14 days, then unlocked with a one-time in-app
purchase. Purchases and restores are handled entirely by Apple through the
App Store. Onus never sees your payment details or Apple Account, and only
checks with the App Store whether the unlock has been purchased.

## Third-Party Links

The exercise library, and the View Instructions option on exercises in a
workout, include optional links to watch a form-tutorial video for a given
exercise. Tapping one opens an in-app browser (not a web view we control) to
a third-party site of your choosing:

- YouTube
- muscleandstrength.com
- musclewiki.com
- the free-exercise-db project page

These are standard web pages operated by those third parties, subject to
their own privacy policies, not ours. Onus does not send any of your data to
these sites beyond the search terms needed to load the page (e.g. an
exercise name).

The User Guide, this Privacy Policy, and the Support page open from
**Settings → About** in the same in-app browser. The Privacy Policy link on
the purchase screen opens this page in Safari.

## Analytics & Tracking

Onus contains no analytics SDKs, no crash reporting services, no advertising
frameworks, and no tracking of any kind. Nothing about your usage of the app
is collected or shared with us or anyone else.

## Children's Privacy

Onus does not knowingly collect data from anyone, so this applies equally
regardless of age. The app is not directed at children and does not require
account creation.

## Changes to This Policy

If this policy changes, the updated version will be posted at this same
location with a new "Last updated" date.

## Contact

onus.support@gmail.com
