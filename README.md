# Lean for Kids

Four touchscreen Lean games in one web app: 5S Rescue, Load the Ship, Mistake-Proof It and Waste Hunter.
Built with Phaser 4.2.1 and plain JavaScript. There is no build step.

## Put it online

**1. Supabase (leaderboard)**
1. Open your project, then SQL Editor > New query.
2. Paste everything from `supabase.sql` and press Run.
3. Go to Project Settings > API Keys and copy the **publishable** key. Copy the project URL too.
4. Paste both into `config.js`. Never use the secret key there.

You can skip this step for the first test. Scores then stay on each TV.

**2. GitHub**
1. Create a new repository.
2. Choose "uploading an existing file".
3. Drag in everything inside this folder, including the `fonts` folder, then commit.

**3. Vercel**
1. Choose Add New > Project and pick the repository.
2. Set Framework Preset to "Other". Leave the build settings empty.
3. Press Deploy, then open the link on the TV.

Every new upload to GitHub updates the site. Refresh the TV page to see it.

## Set up each TV

1. Open the link, tap the gear, and enter the PIN (`2027`, set in `config.js`).
2. Tap **Test this TV** and put many fingers on the screen. You want WebGL, at least 4 touches, and 25 or more frames per second.
3. Choose the **game on this TV**, the language, and **Full screen**.
4. If the test shows a problem, connect a laptop and open the same link in Chrome or Edge.

After the TV has opened the page once with internet, it can open again without it. New scores wait on the TV and upload when the internet returns.

To leave a game early, hold the **X** for 1.5 seconds.
To see all scores on a phone, open your link with `/scores.html` at the end.

## Before the event

- Clear the practice scores: gear > Edit scores > Clear scores for this game (once per game).
- Changing the PIN? Change it in `config.js` and in `supabase.sql`, then run the SQL again.
- The PIN keeps kids out of the menu, but it is not a strong password. Anyone who reads the site's code can find it.

## Which file to change

| To change | Open |
|---|---|
| Any words, English or Malay | `text.js` |
| Problems and answers in Mistake-Proof It | `text.js`, at the bottom |
| Time, points and difficulty | the `RULES_` and `POINTS_` lines at the top of each `game` file |
| Pictures | put your own PNG files in the `images` folder (see `images/README.md`) |
| The built-in drawings | `art.js` |
| Buttons, sounds, score saving | `common.js` |
| Home, team name, results, coordinator menu | `screens.js` |

## How a Phaser game is put together

Each screen is a **scene** with two main parts:
- `create()` runs once. It puts the pictures, buttons and items on the screen.
- `update()` runs about 60 times a second. It moves the clock and checks if time is up.

Good first exercise: open `game4-waste.js`, change `seconds: 90` to `seconds: 30`, upload it, and play again.
Read that file first. It is the shortest one with every idea in it.
