---
title: Word Guesser
tagline: A Wordle-style daily word game for the office, with leaderboards, badges, rewards, and avatars.
order: 2
kind: personal
icon: i-lucide-whole-word
stack:
  frontend: [Vue 3, TypeScript, Inertia v3, Tailwind CSS]
  backend: [Laravel 13]
  data: [MariaDB]
  testing: [Pest, Vitest, ESLint, Prettier, Laravel Pint]
  integrations: [Firebase, Jira]
  ai: [AI integration]
cover: /images/projects/word-guesser/02-mid-game.png
gallery:
  - { src: /images/projects/word-guesser/01-start.png, alt: "Daily Word Game start screen with Jeanne's avatar in the header: today's 5-letter challenge, a hard mode toggle, and a Start Game button" }
  - { src: /images/projects/word-guesser/02-mid-game.png, alt: "A game in progress: three guesses with green and yellow tiles and a colour-coded keyboard" }
  - { src: /images/projects/word-guesser/03-solved.png, alt: "You Won dialog: solved in 4 guesses, +6 Word Bucks earned, and a difficulty rating" }
  - { src: /images/projects/word-guesser/04-profile.png, alt: "Jeanne's profile page with her custom avatar (curly red hair, round glasses, blue hoodie), member-since date, and invite code" }
  - { src: /images/projects/word-guesser/10-badges.png, alt: "The Trophy Room on its All tab: earned badges such as Veteran, Style Conscious, and Word Collector with tier dots and progress bars, beside locked ones, each showing the share of players who have it" }
  - { src: /images/projects/word-guesser/07-chatbot.png, alt: "The Wordly AI assistant panel open beside the solved board, with suggested prompts such as Show my stats and Check the leaderboard" }
  - { src: /images/projects/word-guesser/08-chatbot-chat.png, alt: "A conversation with Wordly: it lists Jeanne's badges, then sets a 9:30 reminder, and the page banner updates to Reminders on" }
  - { src: /images/projects/word-guesser/06-avatar.png, alt: "The avatar customiser on the Hair/Hat tab, with each style previewed on Jeanne's own face" }
  - { src: /images/projects/word-guesser/05-mobile.png, alt: "Word Guesser on a phone, mid-game, with the grid and keyboard sized for touch", mobile: true, caption: Game }
  - { src: /images/projects/word-guesser/09-chatbot-mobile.png, alt: "Wordly chat on a phone: Jeanne asks how her week is going and which badges she has unlocked", mobile: true, caption: Wordly chat }
---

## The problem

The office wanted a small daily ritual everyone could share: one puzzle a day, a bit of friendly competition, and a reason to chat about it.

## What I built

A Wordle-style daily word game built with Laravel 13, Inertia v3, and Vue 3. Every workday everyone gets the same secret word to guess, then competes on leaderboards, earns badges, and unlocks cosmetic rewards with an in-game currency (Word Bucks). There's also practice mode, hard mode, and archive play for catching up on missed days.

Every player can design their own cartoon avatar in a built-in customiser, choosing hair, eyes, clothes, accessories, and colours. Avatars show up across the game, and even react to how your day is going.

Players sign in with their work Microsoft account, so there's nothing new to remember. Streak freezes and daily reminders help people keep their streak going over holidays.

Players can invite colleagues by email, by searching for them by name, or by sharing a QR code. Every player also has their own referral code, which new players enter when they sign up, so both of them earn Word Bucks.

## Tech stack

::project-stack
::

## Technical highlights

- **Separate services for daily, practice, and archive play.** Each mode has its own rules and its own records, so practice games never affect daily stats or leaderboards.
- **Avatar customiser.** Built on DiceBear's Avataaars style. Options are read from the style's schema, configs are saved as JSON, and the avatar's face changes with the player's result or top spot on the leaderboard.
- **Microsoft SSO.** Sign-in goes through the company's Microsoft Entra ID, so only staff can play.
- **Push reminders with Firebase.** Daily reminders are sent as push notifications through Firebase Cloud Messaging.
- **Bug reports straight into Jira.** Players can report a bug from inside the game, and it's created as an issue in Jira through the Jira API.
- **Wordly, an AI chat assistant.** Built with Laravel's AI SDK on Azure OpenAI, with tools that let it look up a player's stats, badges, and leaderboard position, and act for them: setting reminders, buying hints or streak freezes, and changing settings. The page updates straight away when a tool changes something.
- **Gamified data gathering (a proposal).** The last two rows of the grid start locked. If you haven't solved the word after four guesses, a short question appears, and answering it unlocks rows five and six and pays a few Word Bucks. The questions are sample market research for brands, such as which rail networks you've travelled on or which memberships you hold. It shows how a game people already play every day could help brands gather customer insight, with a reward instead of a survey form.
- **Typed end to end and tested with Pest.** Data objects are generated from PHP into TypeScript for the Vue front end.

## Under the hood

A daily game for a whole office means everyone plays at once, it involves a currency, and an AI assistant that must not give the answer away.

::data-model
---
entities:
  - name: Word
    fields: [The word, Can be a daily answer]
    hasOne: [DailyWord]
    has: [Guess]
  - name: DailyWord
    fields: [Date (one word per day), Each word is used once]
    has: [ArchivePlay]
  - name: User
    fields: [Email, Word Bucks balance, Reminder times, Hard mode, Current practice word]
    has: [Score, Guess, ArchivePlay, Transaction, StreakFreeze]
    manyToMany: [Badge]
  - name: Score
    fields: [One per player per day, Won and points, Guesses and time taken, Hints used and hard mode, Difficulty rating]
  - name: Guess
    fields: [Day and guess number, Guessed word, Tile results]
  - name: ArchivePlay
    fields: [One per player per missed day, Guesses, Won and hard mode, Completed at]
  - name: Transaction
    fields: [Amount, Type, Description]
  - name: StreakFreeze
    fields: [Frozen workday, Cost]
  - name: Badge
    fields: [Category and tier, Unlock conditions, Mystery badge or not]
---
::

- **Word Bucks are a ledger, not just a number.** Every change writes a transaction row as well as updating the player's balance. Inside a database transaction, the balance row is locked and read again first, and a deduction larger than the balance is capped at the balance, so two purchases at once can never take a player below zero.
- **The database stops double submissions.** Unique indexes allow one score per player per day and one guess per guess number, so a double click can't create a second game or a duplicate guess. When the indexes were added, existing duplicates were reported, not deleted, because choosing which row to keep would rewrite a player's history.
- **Three modes, three kinds of storage.** Daily games are permanent records that feed the leaderboards. Archive games for missed days get their own table, one per player per day, so catching up never changes a leaderboard. Practice only keeps the current word on the player and the guesses in the session, because nothing about a practice game needs to last. Practice and archive wins share one daily Word Bucks cap, so the archive can't be farmed for currency.
- **One event, several rewards.** Finishing the daily game fires a single event, and separate listeners pay out Word Bucks, award streak milestones, and complete referrals. New rewards don't touch the game logic.
- **The weekly leaderboard is a SQL view.** Weekly totals, win rate, and average guesses are computed by a database view, written once for MariaDB and once for SQLite so the test suite runs against the same view.
- **The AI's rules are enforced in code.** Wordly's tools decide what it can see. Today's word is only returned once the player has finished, and next-guess ideas come from a dictionary query that applies the player's green, yellow, and grey clues, not from the model's memory.
- **Streak freezes follow the working calendar.** Freezes cover workdays only, skipping weekends and bank holidays.
- **Questions only appear when they're needed.** A question is only shown to players who are still guessing after four tries, at most once a day, and never one they've answered before. Questions can be multiple choice, pick several, or free text, and each answer is stored against the player so the responses can be reported on.
- **Invites and referrals are built to resist farming.** You can only invite people after finishing today's game, up to five a day, and nobody can receive more than three invites a day. QR codes carry the player's referral code in the link, which is saved in the session until the new player finishes signing up. Rewards for sending invites are capped each day, and a unique index allows one referral per player, so a second submit fails before anyone is paid twice. Players can change their code once, and new codes are checked for profanity.

## What I'd do next

- Team leaderboards for friendly rivalry between departments
