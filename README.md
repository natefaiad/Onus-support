# Onus User Guide

Onus is a straightforward workout tracker for iPhone and Apple Watch: build
programs, log sets in real time, and see your progress and personal records
over time — with no account, no ads, and no data leaving your device (except
to your own private iCloud, if you choose to back up). This guide walks
through the app's main features.

---

## Table of Contents

- [Getting Started](#getting-started)
- [Home](#home)
- [Starting a Workout](#starting-a-workout)
- [Logging a Workout](#logging-a-workout)
- [Supersets](#supersets)
- [Circuit Workouts](#circuit-workouts)
- [Rest Timer](#rest-timer)
- [Personal Records](#personal-records)
- [Suggestions](#suggestions)
- [Workouts & Programs](#workouts--programs)
- [Exercise Library](#exercise-library)
- [History](#history)
- [Progress Graphs](#progress-graphs)
- [Apple Watch App](#apple-watch-app)
- [Settings](#settings)
- [Accessibility](#accessibility)
- [Data Export, Import & iCloud Backup](#data-export-import--icloud-backup)
- [Apple Health Integration](#apple-health-integration)
- [Privacy](#privacy)
- [Support](#support)

---

## Getting Started

Onus has no sign-up and no account — open the app and start logging. The
first time you launch it, Onus helps you pick a program to start as your
Current program (you can change this later); after that there's nothing to
configure before your first workout. Your data lives on your device (and
syncs to your paired Apple Watch).

**Finding a program.** A few quick questions cover your experience, goal,
days per week, workout length, and equipment, plus (optionally) your sex, age
range, bodyweight, any injury or limitation, and recent sets of lifts you
know. Every question starts with an answer selected, so you can skip anything
you'd rather not share. Onus then lists the programs that fit your answers,
with the best match preselected and tagged **Recommended**. You can pick any
of them, or tap **Show All Programs** to see the rest. Tap a program's info
button to see its description, schedule, and workouts. If you'd rather choose
on your own, tap **Skip, I'll Choose a Program** to see every program; your
answers aren't saved.

**Personalized starting weights.** After you choose, Onus suggests starting
weights for every workout in the program based on your answers, shown next to
the program's defaults before anything changes. Only weights change, never
sets or reps. Weights are rounded down to your weight increments, and
dumbbell weights are per dumbbell. Tap **Use These Weights** to apply them, or
**Keep Program Defaults**. These are starting estimates, not medical advice:
warm up, keep good form, and adjust any weight that feels too heavy or too
light after your first session. If you have an injury or health condition,
check with a doctor before starting.

If you skipped the questions, Home shows a **Personalize Your Weights** card
until you've logged a few workouts. **Cancel** closes the questions without
saving, and if you've changed an answer, Onus asks before discarding it.

**Updating your profile and weights.** In **Settings → Training Profile** you
can change your experience, goal, age range, sex, bodyweight, and injury or
limitation one at a time; each change saves right away. To get new weights for
your current preloaded program, tap **Update Weights** there. Onus bases them
on your workouts from the last 90 days, and on your training profile for lifts
you haven't logged, and you review every change first. Weights you've changed
yourself stay as they are unless you turn on **Also Update Weights You've
Changed**, and **Keep Current Weights** leaves them all as they are. Custom
programs are never changed.

Onus can also offer to update weights when you make a preloaded program
current, if you haven't done its workouts in the last 90 days. To stop it
asking, tap **Don't Ask Again** or turn off **Ask When Program Changes** in
**Settings → Training Profile**.

**Permissions and your free trial.** The last setup screen explains the two
permissions Onus asks for next: notifications, so the rest timer can alert
you, and Apple Health (see [Apple Health
Integration](#apple-health-integration)). It also states the trial terms:
Onus is free for 14 days, then a one-time purchase, shown in your currency,
unlocks it forever.

The app is organized into four tabs: **Home**, **History**, **Workouts**,
and **Settings**. The exercise library lives inside Settings rather than its
own tab (see [Exercise Library](#exercise-library)).

## Home

Home is your launch pad. From here you can:

- See your **Current Program** front and center, with its workouts listed
  underneath — tap a workout's play button to quick-start it pre-filled with
  its planned exercises and sets.
- See what's up in each program: the workout that follows your most recent one
  is tagged **Next**, and the others show how long ago you last did them
  ("Today", "1d", "2d", and so on).
- See which workouts in your Current Program have
  [Suggestions](#suggestions) waiting: a **View N Suggestions** button appears
  on those workouts.
- See any other **Active Programs** you're running, collapsed below the
  current one, so you can switch between multiple programs (e.g. alternating
  a strength block with a conditioning block) without losing track of either.
  Swipe one of them right to **Set as Current**, or left to **Deactivate** it,
  without opening the Workouts tab.
- Edit a workout in any of these programs: swipe it left and tap **Edit** to
  open it in the workout editor.

## Starting a Workout

There are two ways to start a session:

1. **From your iPhone** — quick-start any workout listed on Home, pre-loaded
   with its planned exercises, sets, reps, and target weights. Only programs
   marked **Active** in the Workouts tab show up on Home, so mark a program
   Active there first to make its workouts available to quick-start. (The
   Workouts tab itself is for building and editing programs/workouts, not
   starting them — quick-start happens from Home.)
2. **From your Apple Watch** — start a workout directly on the Watch, even
   without your iPhone nearby. Only programs marked **Active** on iPhone are
   synced to the Watch, so the same Active programs available to quick-start
   on Home are what you'll see there (see
   [Apple Watch App](#apple-watch-app)).

Only one workout can be in progress at a time. While one is running, the
start buttons on Home are hidden, and starting from the other device joins
the workout already in progress instead of replacing it.

If a workout you start from Home has [Suggestions](#suggestions), Onus asks
first: **Review Suggestions** opens them so you can accept or dismiss each
one, then **Save & Start** starts the workout with the new targets. **Start
Without Changes** skips the review.

## Logging a Workout

The active workout screen lists each exercise as an expandable card. For each
set you log:

- **Weight** and **Reps**, entered on a custom numeric keypad — big digit
  keys, a decimal key (only where relevant, e.g. disabled for reps; it types a
  comma where your region writes decimals with one, as in 22,5), and a
  dedicated +/- stepper sized per muscle group (see [Settings](#settings)) so
  you can nudge a value without touching the keyboard. A **Next** button
  jumps you straight to the following field, scrolling it into view. Weights
  show as **lb** or **kg**, and a bodyweight set as **BW**. For dumbbell
  exercises, log the weight of **one** dumbbell (pressing two 50 lb
  dumbbells, log 50); Onus counts both hands toward volume automatically.
- **Previous** — the weight and reps you logged for that exact set last time,
  shown right next to the input so progressive overload is a glance away.
- A **Complete** checkmark per set — tap it to log the set (and trigger the
  rest timer). Completing every set in an exercise automatically collapses it
  and expands the next one (for a superset, both exercises have to be
  finished first — see below).

You can add or remove exercises and sets mid-workout (**Add Exercises** lets
you pick several at once), and a running
**elapsed time** is always visible in the toolbar. **Replace Exercise** opens
the exercise picker filtered to that exercise's muscle group; tap the chip
again or **All** to see every exercise. To check your form, choose
**View Instructions** from an exercise card's ⋯ menu. When you're done,
**Finish Workout** saves it to your history; **Discard Workout** throws it
away.

Swipe the workout down to get back to the rest of the app. A banner at the
bottom of the screen keeps showing the workout name, the exercise and set
you're on, and any running timer. Tap it to jump back in.

If a workout was started from a template and you changed the plan on the fly
(added/removed an exercise or set, changed a target), or Onus has
[Suggestions](#suggestions) for it, the workout's summary shows a button above
its stats that says what it offers, such as **3 Template Updates & 1
Suggestion**. Tap it to open **Update Template**, which lists what changed by
exercise so you can accept the changes into the template or reject them and
keep the template as-is.

## Supersets

A **Superset** pairs two exercises to perform back-to-back, at your own pace.
To create one, open a workout's options menu, choose **Add Superset**, select
two exercises, and tap **Group as Superset**. (The option needs at least two
standalone exercises in the workout.)

Each superset has its own name, a **Sets** count, and a **Rests** duration
taken after each round. During a workout, the superset's card shows both
exercises and only moves on once **both** have completed the current round.
If you remove one exercise from a superset, the other goes back to being a
regular standalone exercise.

## Circuit Workouts

A **Circuit** turns a whole workout into a timed interval session: Onus runs
the clock and moves you from exercise to exercise. To set one up, open the
workout's options menu and choose **Convert Workout to Circuit**. Every
exercise joins one circuit (any supersets are merged into it), and exercises
you add later join it automatically. To go back, choose **Convert Workout to
Standard**, which removes the timing and makes every exercise standalone
again.

A circuit has four settings:

- **Sets** — how many rounds to run. Every exercise in the circuit always has
  the same number of sets.
- **Work** — how long each exercise's interval lasts (60 seconds by default).
- **Transition** — rest between exercises within a round (15 seconds by
  default).
- **Recovery** — rest after a full round, before the next one starts (your
  Default Duration rest by default).

The −/+ buttons change these by your **Rest Timer → Increment** setting. You
can rename the circuit and reorder its exercises from its header menu.

**Running a circuit.** On iPhone, tap **Start Circuit** to begin the first
work interval. On Apple Watch, a 5-second "Starting in" countdown shows which
exercise is up first. The circuit then runs round by round: set 1 of every
exercise, then set 2, and so on. The timer shows **Now:** during work and
**Next:** during rests, plus where you are in the round. Work intervals are
shown in gold and rests in teal. The controls are **Pause**, **−**/**+**
(adjust the current phase by your Increment), and **Skip** (end the current
phase now; skipping a work interval completes that set). If you change the
Work time mid-session, it applies to the next interval.

**Logging reps.** Since the timer finishes each set for you, reps are
confirmed afterwards. A set whose interval has ended is waiting **to log**,
shown with its values and checkmark in gold. Onus pre-fills a suggestion
from your previous round, the template's target, or your last session. Tap
the check to log it as-is, or edit the values first. On Apple Watch, the **To
Log** page steps through the waiting sets with the ‹ and › buttons. If you
tap **Finish Workout** with sets still unlogged, Onus offers to take you back
to log them.

**Automatic pause.** So you don't miss an interval while you're entering
numbers, a circuit pauses on its own at the next phase change when you're
typing on iPhone, when you're on the To Log page on the Watch, or when
you've swiped the workout down to the banner. If you've left Onus, you'll
get a **Circuit Paused** notification. Press play to pick up where you left
off.

Circuit sets don't count toward [Personal Records](#personal-records), since
timed intervals aren't comparable to regular sets. Onus ships with a
preloaded **Total Body Circuit** program if you want to try one out.

## Rest Timer

In a standard workout, completing a set automatically starts a rest timer
(except after the last set). It uses the exercise's own rest time, or your
Default Duration if it doesn't have one. The timer shows what's coming next
(the exercise and set number) and has **Pause**, **−**/**+**, and **Skip**
controls. The −/+ step is set in **Settings → Rest Timer → Increment**. It
keeps counting even if you background the app, alerting you with your chosen
sound when it ends. Alerts already delivered are cleared from Notification
Center once you're back in Onus or the workout ends. If notifications are
off, see [Settings → Permissions](#settings).

## Personal Records

Onus automatically detects when a completed set is a new personal record for
that exercise and celebrates it with an on-screen trophy card, on iPhone and
Apple Watch, that stays up long enough to read. PR sets
stand out in the active workout (with a trophy), in workout summaries (a gold
tile counts the workout's PRs, and each PR set has a gold number and a PR
tag), and in [Progress Graphs](#progress-graphs) (where PR points are drawn
larger and in a distinct color) — so your best lifts are always easy to spot. Sets logged during a [circuit](#circuit-workouts) aren't
counted as PRs.

## Suggestions

After a workout, Onus looks at your last few sessions of each exercise and,
where the pattern is clear, suggests what your next session should start
from:

- A little more weight once you've hit your reps two sessions in a row, or in
  most of your recent sessions with a rep short in between.
- Another rep while you're working up a rep range (see below). When the next
  weight up is a big jump (10 to 15 lb dumbbells), you build more reps first
  so you're ready for it.
- Holding steady, or easing off, when the reps aren't coming. If you've never
  reached a target, Onus keeps the weight and lowers the reps to what you're
  doing, as long as that's at least 5.
- A reset to about 90% after a slide, a long plateau, or heavy sets of 5 reps
  or fewer that come up a rep short three sessions in a row.
- One more set for an under-trained muscle that's stalled.
- **Match what you lift**, when the workout's weights no longer match what
  you've lifted in your last couple of sessions.

Suggestions start after you've logged an exercise twice. Each one shows your
current sets beside the suggested ones (what changes is in teal) and explains
why, using your own numbers. Tap **Based on N sessions** to see the sessions
behind it. Reps well past your target earn a bigger jump than one step.
Suggestions come from what you've actually logged, so suggested weights always
land on weights you load, in pounds or kilograms; your weight increment
settings only change the ± buttons. Rep targets go up to 20 for weighted
exercises and 30 for bodyweight.

Suggestions pause for a few sessions after time off, and a workout broken up
by repeated long breaks gets none until you've trained steadily again. If your
Training Profile's goal is General Fitness, your age range is 60+, or you've
noted an injury or limitation, Onus progresses more gently and doesn't nudge
you for being a rep short here and there.

**Where they appear.**

- In **Update Template** on a workout's summary (right after you finish, or
  later from History). Suggestions start unselected there, so nothing changes
  unless you pick one.
- As a **View N Suggestions** button on each workout in your Current Program
  on Home, on the workouts in a program you're editing, and in the workout
  editor. The button opens the workout straight into a deck of cards: swipe
  right or tap **Accept** to apply one to the workout (kept only if you save),
  or swipe left or tap **Dismiss**.
- When you start a workout from Home that has suggestions (see
  [Starting a Workout](#starting-a-workout)).

A dismissed suggestion stays hidden until you've logged two more sessions of
that exercise. Once you accept one, or change that exercise's sets or rep
range yourself, it waits for your next session before suggesting anything
else. To turn Suggestions off entirely, go
to **Settings → Training Profile → Suggestions**.

**Rep ranges.** To train within a range of reps, open an exercise's ⋯ menu in
the workout editor and choose **Rep Range…** (e.g. 8–12). Suggestions then
use double progression: add reps until every set reaches the top of the
range, then add weight and start back at the bottom.

## Workouts & Programs

The **Workouts** tab has two sub-tabs:

- **Programs** — a program groups related workouts together (e.g. a
  Push/Pull/Legs split or an Upper/Lower split). Mark a program **Active** to
  make it available to quick-start, and mark one **Current** to feature it on
  Home. You can also swipe a program right to **Set as Current** (which
  activates it if needed) or left to **Deactivate** it; the current program
  doesn't swipe. Once a program isn't active, swipe it left to **Hide** a
  preloaded one or **Delete** a custom one. Onus ships with 18 preloaded
  programs, from first-time and bodyweight-only programs to dumbbell,
  home-gym, and full-gym splits; you can choose which ones appear in your library from **Settings →
  Data → Preloaded Programs**.
- **Workouts** — individual workout templates (e.g. "Push Day"), each a list
  of exercises with planned sets, target reps, target weight, and a rest
  timer duration per exercise. Workouts can belong to one or more programs,
  or stand alone. Swipe a workout left to **Hide** a preloaded one or
  **Delete** a custom one; the change reaches your Apple Watch right away.

The preloaded programs include First Steps Full Body (for true beginners),
Novice Barbell Progression, Dumbbell Full Body (for home), Upper Lower Heavy &
Volume, Strength & Balance (for older adults or anyone training around a
limitation), Two-Day Express, Bodyweight Basics, Power & Hypertrophy Upper
Lower, and Total Body Circuit, among others. Each has a short description and
schedule you can read when choosing one. If you renamed a preloaded program
yourself, it keeps your name.

**Rest Day Core** is an add-on to run alongside your main program: three short
core workouts for the days between lifting sessions (Core Stability, Core
Strength, and a timed Core Circuit), using only your bodyweight and a pair of
dumbbells. For its holds and carries, the reps are seconds. Onus doesn't
recommend it as a starting program, so mark it **Active** in the Workouts tab
to see it on Home and your Apple Watch.

Both programs and workouts are fully editable — reorder exercises and sets,
pair exercises into supersets, turn a workout into a circuit, adjust targets,
or delete what you no longer need. When adding workouts to a program, the
confirm button shows how many you've selected (e.g. **Add (3)**), and **Add
Exercises** in the workout editor lets you pick several exercises at once. If
you try to close an editor with unsaved edits, Onus asks whether to **Discard
Changes** or **Keep Editing**. Deleting a program or workout, or converting a
workout to a circuit or back, asks you to confirm first. While editing a workout, **View Instructions**
in an exercise card's ⋯ menu looks up its form, and **Rep Range…** gives the
exercise a range of reps for [Suggestions](#suggestions) to work within. When
a workout has suggestions, the editor shows a **View N Suggestions** button.

**Copying.** To start from something you already have, tap the add button on
either sub-tab and choose **Copy Existing**, then pick the program or workout
to copy. The copy opens in the editor named "&lt;original&gt; (Copy)", ready
to rename, and nothing is saved until you tap Save.

- **Copying a workout** copies everything: notes, exercises, sets and
  targets, rest times, and supersets/circuits. The new workout stands alone
  and isn't added to any program.
- **Copying a program** keeps its workouts in the same order (but not its
  Active/Current status). By default the copy shares the original's
  workouts, so editing one updates both. Turn on **Duplicate Workout
  Templates** to give the new program its own independent copies of each
  workout instead. You can name each copy before saving.

## Exercise Library

Browse the full built-in exercise catalog from **Settings → Exercises →
Exercise Library**, filterable by muscle group, equipment type, and search
text. Each exercise entry shows its primary and secondary muscles and
equipment, and has a lookup menu for form instructions via YouTube,
muscleandstrength.com, musclewiki.com, or the free-exercise-db project —
opened in an in-app browser so you never leave Onus.

Muscle groups are Chest, Back, Shoulders, Biceps, Triceps, Forearms, Core,
Quads, Hamstrings, Glutes, Calves, Full Body, Cardio, and Other.

Some exercises go by more familiar names than they used to, for example
**Face Pull** (was Cable Rear Delt Row), **Plank** (was Power Point Plank),
**Bulgarian Split Squat** (was Single Leg Split Squat), and **Bicycle
Crunch** (was Air Bike). Renaming an exercise never changes your history or
PRs. A few also moved to a better-fitting muscle group: the farmer's walk is
under Forearms, rack pulls under Back, and hip abduction under Glutes.

The catalog also covers the standing barbell overhead press, hip thrusts, the
clean and jerk and snatch, landmine and safety-bar variations, glute-band
moves, core work such as the side plank, hollow body hold and Pallof press,
and conditioning moves like box jumps, sled pushes and wall balls. Search
ignores capitals and accents, and custom exercises sort alphabetically with
the built-in ones.

You can also add your own **custom exercises** with a name, primary muscle,
any number of secondary muscles, and equipment type — useful for movements
not in the built-in catalog or gym equipment that's a little different from
the standard. Secondary muscles appear in brackets after the primary one,
e.g. "Chest (Triceps, Shoulders)". Filters and progress use the primary
muscle. A custom dumbbell exercise has a **Uses One Dumbbell** toggle for
movements where a single dumbbell is the whole load (like a goblet squat), so
its volume isn't doubled.

To change a custom exercise later, swipe left on it in the library and tap
**Edit**. Tap **Archive** to retire one: it leaves the library and exercise
pickers, but your history, Progress graphs, and any workout that uses it keep
it. **Settings → Exercises → Custom Exercises** lists all of your own
exercises, with an **Archived** tab where you can swipe to **Unarchive** one.
When adding exercises to a workout, you can multi-select several at once
instead of adding them one at a time.

## History

Every completed workout is logged with:

- A **Last 10 Days** summary — workouts completed, total volume, and average
  duration over the last 10 days.
- A **muscle map** of those 10 days — a front and back anatomical figure with
  each muscle shaded by how hard and how recently you trained it. A muscle
  fades a little each day as it rests and clears 10 days after you last
  worked it, so you can see at a glance what's due.
  **Show Details** lists the hard sets each muscle got.
- A list of past sessions grouped into This Week, Last Week, and months.
- A **detail view** per session: the workout's name, program, start and finish
  times, and duration at the top, then total volume, calories, average heart
  rate (if you use the Watch), and the number of PRs, followed by the muscle
  map and a full set-by-set breakdown with PR sets marked.

**Fixing a past workout.** Open a workout from History and tap **Edit**, beside
the Exercises list, to correct weights and reps, add or delete sets, or add or remove exercises.
Each set shows what was originally logged. Personal records, volume, Progress
graphs, and the muscle map update to match, including the PRs of later
workouts. Editing isn't available while a workout is in progress, and the
workout's Apple Health entry is left as it was.

History has a **Progress** sub-view alongside the chronological list — see
[Progress Graphs](#progress-graphs) below. You can also set a **Start Date**
in Settings to limit how far back both views look.

## Progress Graphs

Track how an exercise is trending over time as a line chart, from
**History → Progress**. Choose **Add Graph** from the ⋯ menu to pick any
exercise — from a program, a specific workout, or your other logged exercises
— and Onus plots it going forward.

Each graph can show **1RM Estimate**, **Top Set**, **Volume**, or **Max
Reps**, over the last **30, 60, or 90 days** or **All Time**, with an
optional trend line. PR sets stand out as larger, highlighted points. **Add
Graph**, **Filter Graphs…** (to narrow which graphs are shown) and **Manage
Graphs…** (to bulk-edit or delete them) are in the ⋯ menu beside the program
or workout name, which stays pinned as you scroll; Filter only appears when
there's something else to switch to. If you'd rather not manage graphs by
hand, turn on **Only Show Current Program** in **Settings → History →
Progress Graphs** and Onus keeps your graphs in sync with your Current
program's exercises automatically (Add Graph is then left out of the menu).

## Apple Watch App

With the Onus Apple Watch app, you can start, log, and finish a whole workout
from your wrist, even without your iPhone nearby. Programs and workouts are
set up on iPhone and sync to the Watch.

- **Home** on the Watch mirrors your active programs and workouts from the
  phone, so you can quick-start the same way you would on iPhone. Each
  program's workouts are listed in the order you arranged them in that
  program, as on iPhone Home, and the workout that follows your most recent
  one is tagged **Next**, while the others show how long ago you last did
  them. Opening a workout that has no exercises yet reminds you to add
  exercises on iPhone.
- **Active workout** shows the current exercise, a segmented progress bar for
  its sets (teal for done, pulsing for the current set, red for skipped, or
  outlined when **Differentiate Without Color** is on), and **REPS** and
  **LB** or **KG** rows with −/+ buttons. A bodyweight set shows **BW**. Reps
  change by 1 and weight by the exercise's increment. You can also turn the
  **Digital Crown** to adjust whichever value is outlined, or tap the outlined
  value again to type an exact number on a keypad (with a decimal comma where
  your region uses one). Buttons along the bottom step to the previous or next
  set and complete the current one.
- In a standard workout, the rest timer appears on the same screen, with
  **−**/**+** around the countdown and **Pause** and **Skip** below it, plus
  what's up next. Circuit workouts get a dedicated interval timer page, and
  the set screen becomes the **To Log** page (see
  [Circuit Workouts](#circuit-workouts)).
- Firm haptic taps let you know when to lift: three buzzes when rest ends,
  two when a circuit work interval ends, and a tick for each of the last
  three seconds of a circuit interval.
- Swipe over to the **Now Playing** screen to control music without leaving
  the workout.
- A **summary** screen shows elapsed time, your live heart rate, and active
  calories at the top, followed by every exercise and set for the
  in-progress workout, opened at the exercise you're on. You can add or remove sets and jump directly to any
  set. It flags whether you finished every set or left some incomplete, and
  if you tap **Finish Workout** with sets still open, Onus double-checks that
  you meant to before wrapping up.
- **Working out with both devices.** A workout started on either iPhone or
  Apple Watch joins the other automatically whenever they're in range, and
  both stay in sync while you train. Log a set on one and it shows up on the
  other, the timer matches on both, and the iPhone shows your Apple Watch's live
  heart rate and calories. If both devices change the same set at once, the
  most recent change wins. Finishing or discarding on either device ends the
  workout on both. When you finish or discard on iPhone, the Watch simply
  returns to its home screen; it only shows an alert if sets you logged on the
  Watch after the workout ended couldn't be saved.
- Workouts done only on the Watch sync back to iPhone automatically via
  WatchConnectivity — no internet connection involved, just a direct
  device-to-device link — and, just like on iPhone, you'll get a chance to
  review and accept any changes back into the template: the Watch's workout
  summary shows an **N Template Updates** button when there are some.
- A watch face complication gives you a one-tap shortcut straight into Onus.

## Settings

Onus is tuned to how you train:

- **Appearance** — light, dark, or system.
- **Training Profile** — the **Body Map** figure (Male or Female) for the
  muscle map (until you pick one, Onus follows the sex in Apple Health),
  [Suggestions](#suggestions) on or off, **Update Weights** for your current
  preloaded program, **Ask When Program Changes**, and your training answers
  (see [Getting Started](#getting-started)).
- **Exercises** — the Instructions Source for form lookups (YouTube, etc.),
  the [Exercise Library](#exercise-library), and your Custom Exercises.
- **Weight** — **Unit**: pounds (lb) or kilograms (kg) (switching doesn't
  touch your stored data, only how it's displayed, on iPhone and Apple Watch),
  and **Previous Set**: show your last performance
  for the _same workout_ only, or for _any workout_ that used the same
  exercise.
- **Weight Increment** — the +/- step for Lower Body, Upper Body, and
  Isolation movements. Each has a **General** step, plus optional **Equipment
  Overrides** (e.g. Lower Body steps by 10 lb but dumbbells by 5), so the
  quick-adjust buttons match how you actually load a bar or pick a dumbbell.
  These apply to the −/+ buttons on iPhone and to the −/+ buttons and Digital
  Crown on Apple Watch, including mid-workout.
- **Rest Timer** — Default Duration, Increment (how much the −/+ timer
  buttons and circuit settings change by: 5, 10, 15, 30, or 60 seconds), and
  completion Sound.
- **History** — a Start Date cutoff for History and Progress, plus default
  metric, date range, and trend-line settings for new [Progress
  Graphs](#progress-graphs).
- **Data** — choose which Preloaded Programs appear in your library, and
  Import/Export Data (see below).
- **Permissions** — appears only when notifications or saving workouts to
  Apple Health are turned off. It says what stops working (rest timers can't
  alert you in the background, or workouts aren't saved to Health) and opens
  the right place in the Settings app to turn it back on.
- **Purchase** — how many trial days are left, **Unlock Full Version** (with
  its price), and **Restore Purchases**. A purchase waiting for approval
  through Ask to Buy shows "Waiting for approval", and Onus unlocks as soon as
  it's approved. If a purchase is refunded, Onus locks again, but never during
  a workout: the workout in progress always finishes first.
- **About** — this User Guide, the [Privacy Policy](PRIVACY_POLICY.md), and
  Support.

## Accessibility

Onus works with the accessibility settings on your devices:

- **VoiceOver** reads weights, sets and times in full ("135 pounds, 8 reps",
  "1 minute, 30 seconds remaining"), names every weight and reps field, says
  whether a card is expanded, and announces when a rest or circuit interval
  runs out and when you set a personal record. Swipe up or down to adjust
  sets, rest and circuit times (and reps and weight on Apple Watch), and use
  **Move Up** and **Move Down** to reorder lists. Progress graphs work with
  Audio Graphs, and the muscle map reads out how many sets each muscle got.
- **Larger text.** At accessibility text sizes, stat tiles stack one per
  line, Settings rows show their value under the label, the muscle breakdown
  puts each name above its bar, and suggestion cards scroll. A workout's set
  table and the weight keypad stop growing at the largest standard size so
  they stay readable; touch and hold a keypad key to see it enlarged.
- **Increase Contrast** darkens teal, gold and secondary text in Light Mode,
  and **Smart Invert** leaves the Onus logo and the muscle map's colors as
  they are.
- **Reduce Motion** stops the heart-rate pulse and button animations, and the
  active workout jumps to the current set instead of scrolling.
- On Apple Watch, **Differentiate Without Color** outlines a missed set in the
  set progress bar instead of filling it.

## Data Export, Import & iCloud Backup

From **Settings → Data → Import/Export Data** you can:

- **Export Workout History** as a CSV — every completed set across every
  session, ready for a spreadsheet. A workout, program or exercise name
  starting with =, +, - or @ begins with an apostrophe, so a spreadsheet shows
  it as text rather than running it as a formula.
- **Export Programs & Workouts** as a JSON file you can share (e.g. AirDrop
  it to a friend or training partner) so they can preview and selectively
  import your programs and workout templates.
- **Import Programs & Workouts** from a file someone shared with you the same
  way — you'll see a preview before anything is added. A file that isn't an
  Onus programs export, or is larger than 10 MB, shows "Import Failed".
- **iCloud Backup** — Onus automatically saves a private snapshot of all
  your data (programs, workouts, history, and settings) to your own iCloud
  Drive, so it can be recovered if you lose or replace your device. A finished,
  edited, or deleted workout is backed up within seconds, other changes within
  about a minute, and anything still waiting when you leave the app. Onus keeps
  your newest 3 backups, plus one from each of the last 7 days and each of the
  last 4 weeks. You can also tap **Back Up Now**, or **Restore from Backup** to
  pick a saved backup. Restoring replaces your current settings and anything
  also in the backup with the saved versions; anything that isn't in the
  backup stays on your device. If iCloud Drive isn't available, this screen
  tells you backups are off. See the [Privacy Policy](PRIVACY_POLICY.md) for
  details on what this backup contains and where it goes.

**Restoring after a reinstall or reset.** If you reinstall Onus, or it ever
has to set aside the data on your iPhone, it offers to restore your latest
backup. If a restore fails, Onus says why: the backup was made by a newer
version of Onus (update Onus from the App Store), it couldn't be read, or it
couldn't be downloaded from iCloud (check that you're online and signed in to
iCloud). **Try an Older Backup** steps back to the previous backup if the
newest one won't restore.

**If Onus can't open its data.** Onus never erases your data to get going
again. If the data saved on your iPhone can't be opened, Onus sets it aside
on the device, starts fresh, and offers your iCloud backup. If your iPhone
hasn't been unlocked since it restarted, Onus shows **Unlock to Continue**
and opens your workouts as soon as you unlock it. If Onus still can't load
(usually because the device is low on space), free up some space and tap
**Try Again**, or, as a last resort, **Reset App Data**, which asks first,
sets the data aside, and starts over. Your iCloud backups aren't touched.

## Apple Health Integration

With permission, Onus reads heart rate and active energy burned for live stats
and calories, your weight (to estimate calories when the Watch doesn't supply
a measured value), and your sex (to choose the muscle map's figure). If you
answer the training questions from Home's **Personalize Your Weights** card,
your weight and sex from Health can also fill in those answers. The Apple Watch app reads only
heart rate and active energy. Every completed workout is also written to Apple
Health so it shows up alongside your other activity.
Workouts tracked with the Apple Watch are saved by the Watch with measured
heart rate and calories. Workouts logged from iPhone alone are saved by the
iPhone with estimated calories. A workout is never saved twice when you use
both devices. Strength workouts are saved as Traditional Strength Training,
and circuit workouts as High Intensity Interval Training, each under its
Onus name (e.g. "Push Day"). Workouts under 2 minutes or with nothing logged
aren't saved to Health. If saving to Health is turned off, [Settings →
Permissions](#settings) shows how to turn it back on. This is all
handled by Apple's HealthKit framework
directly on your device — see the [Privacy Policy](PRIVACY_POLICY.md) for
details.

## Privacy

Onus doesn't collect, transmit, or sell any of your data — full details are
in the [Privacy Policy](PRIVACY_POLICY.md).

## Support

Have a question, found a bug, or want to request a feature?
onus.support@gmail.com
