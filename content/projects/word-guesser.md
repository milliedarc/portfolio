---
title: Word Guesser
tagline: A Wordle-style daily word game for the office, with leaderboards, badges, rewards, and avatars.
order: 5
kind: personal
label: Adopted company-wide
icon: i-lucide-whole-word
stack:
  frontend: [Vue 3, TypeScript, Inertia v3, Tailwind CSS]
  backend: [Laravel 13]
  data: [MariaDB]
  testing: [Pest, Vitest, ESLint, Prettier, Laravel Pint]
  integrations: [Firebase, Jira]
  ai: [AI integration]
cover: /images/projects/word-guesser/02-mid-game.webp
gallery:
  - { src: /images/projects/word-guesser/01-start.webp, alt: "Daily Word Game start screen with Jeanne's avatar in the header: today's 5-letter challenge, a hard mode toggle, and a Start Game button" }
  - { src: /images/projects/word-guesser/02-mid-game.webp, alt: "A game in progress: three guesses with green and yellow tiles and a colour-coded keyboard" }
  - { src: /images/projects/word-guesser/03-solved.webp, alt: "You Won dialog: solved in 4 guesses, +6 Word Bucks earned, and a difficulty rating" }
  - { src: /images/projects/word-guesser/04-profile.webp, alt: "Jeanne's profile page with her custom avatar (curly red hair, round glasses, blue hoodie), member-since date, and invite code" }
  - { src: /images/projects/word-guesser/10-badges.webp, alt: "The Trophy Room on its All tab: earned badges such as Veteran, Style Conscious, and Word Collector with tier dots and progress bars, beside locked ones, each showing the share of players who have it" }
  - { src: /images/projects/word-guesser/07-chatbot.webp, alt: "The Wordly AI assistant panel open beside the solved board, with suggested prompts such as Show my stats and Check the leaderboard" }
  - { src: /images/projects/word-guesser/08-chatbot-chat.webp, alt: "A conversation with Wordly: it lists Jeanne's badges, then sets a 9:30 reminder, and the page banner updates to Reminders on" }
  - { src: /images/projects/word-guesser/06-avatar.webp, alt: "The avatar customiser on the Hair/Hat tab, with each style previewed on Jeanne's own face" }
  - { src: /images/projects/word-guesser/05-mobile.webp, alt: "Word Guesser on a phone, mid-game, with the grid and keyboard sized for touch", mobile: true, caption: Game }
  - { src: /images/projects/word-guesser/09-chatbot-mobile.webp, alt: "Wordly chat on a phone: Jeanne asks how her week is going and which badges she has unlocked", mobile: true, caption: Wordly chat }
---

## The problem

The office wanted a small daily ritual everyone could share: one puzzle a day, a bit of friendly competition, and a reason to chat about it.

## How it started

Word Guesser was one of my first projects. I built the first version *without* any AI help, because I was using it to learn. Since then it has grown one feature at a time into the game it is today.

It started as a side project, and the company adopted it as an official internal site. Now 10+ people play it every day across the Cirencester and London offices.

## What I built

A Wordle-style daily word game built with Laravel 13, Inertia v3, and Vue 3. Every workday, everyone guesses the same word, then competes on leaderboards, earns badges, and spends Word Bucks, the in-game currency, on cosmetic rewards. Practice, hard mode, and an archive of missed days give people more to play.

Players design their own cartoon avatar, which shows up across the game. Streak freezes and daily reminders help keep streaks alive, and inviting colleagues by email, name search, or QR code earns Word Bucks for both players.

## Tech stack

::project-stack
::

## Technical highlights

- **Avatar customiser.** Built on DiceBear's Avataaars, with options read from the style's schema. Avatars react to the player's result and leaderboard spot.
- **Wordly, an AI chat assistant.** Built with Laravel's AI SDK on Azure OpenAI. Its tools can look up stats and badges, set reminders, buy hints, or change settings, and the page updates straight away.
- **Microsoft SSO.** Sign-in goes through the company's Microsoft Entra ID, so only staff can play.
- **Firebase and Jira integrations.** Daily reminders arrive as push notifications, and in-game bug reports become Jira issues.
- **Gamified data gathering (a proposal).** Rows five and six start locked. Answering a short market-research question unlocks them and pays Word Bucks. This shows how a daily game could gather customer insight for brands without a survey form.
- **Typed end to end and tested with Pest.** PHP data objects are generated into TypeScript for the Vue front end.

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

- **Word Bucks are a ledger, not just a number.** Every change writes a transaction row. The balance row is locked inside a database transaction, so two purchases at once can never take a player below zero.
- **The database stops double submissions.** Unique indexes allow one score per player per day and one guess per guess number, so a double click can't create a duplicate. Existing duplicates were reported, not deleted, because choosing which row to keep would rewrite a player's history.
- **Three modes, three kinds of storage.** Daily games are permanent and feed the leaderboards. Archive games get their own table, so catching up never changes a leaderboard, and practice games only live in the session. A shared daily cap stops the archive being farmed for Word Bucks.
- **One event, several rewards.** Finishing the daily game fires one event, and separate listeners pay Word Bucks, award streak milestones, and complete referrals.
- **The weekly leaderboard is a SQL view.** Weekly totals, win rate, and average guesses are computed by a database view, written for both MariaDB and SQLite so the tests run against the same view.
- **The AI's rules are enforced in code.** Wordly can only see today's word once the player has finished. Guess ideas come from a dictionary query using the player's clues, not from the model's memory.
- **Invites are built to resist farming.** Daily limits on sending and receiving invites, capped rewards, and a unique index on referrals mean nobody gets paid twice.

## What I'd do next

- Team leaderboards for friendly rivalry between departments
