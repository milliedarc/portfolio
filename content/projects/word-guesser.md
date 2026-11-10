---
title: Word Guesser
tagline: A daily word game for the whole office, with streaks, leaderboards and rewards.
order: 2
kind: professional
stack: [Laravel 13, Inertia v3, Vue 3, TypeScript, Tailwind CSS, Microsoft SSO]
cover: /images/projects/word-guesser/02-mid-game.png
gallery:
  - { src: /images/projects/word-guesser/01-start.png, alt: "Daily Word Game start screen: today's 5-letter challenge, a hard mode toggle and a Start Game button" }
  - { src: /images/projects/word-guesser/02-mid-game.png, alt: "A game in progress: three guesses with green and yellow tiles and a colour-coded keyboard" }
  - { src: /images/projects/word-guesser/03-solved.png, alt: "You Won dialog: solved in 4 guesses, +6 Word Bucks earned and a difficulty rating" }
  - { src: /images/projects/word-guesser/04-profile.png, alt: "A player's profile page with avatar, member-since date and shareable invite code" }
  - { src: /images/projects/word-guesser/05-mobile.png, alt: "Word Guesser on a phone, mid-game, with the grid and keyboard sized for touch", mobile: true }
---

## The problem

The office wanted a small daily ritual everyone could share: one puzzle a day, a bit of friendly competition and a reason to chat about it.

## What I built

A daily word game for the whole office: one shared word per workday, with leaderboards, streaks, badges and an in-game currency (Word Bucks) for cosmetic rewards. There's also practice mode, hard mode and archive play for catching up on missed days.

Players sign in with their work Microsoft account, so there's nothing new to remember. Streak freezes and daily reminders help people keep their streak going over holidays.

## Technical highlights

- **Separate services for daily, practice and archive play.** Each mode has its own rules and its own records, so practice games never affect daily stats or leaderboards.
- **Microsoft SSO.** Sign-in goes through the company's Microsoft Entra ID, so only staff can play.
- **Vue 3 + Inertia v3 on Laravel 13.** Server-driven routing with a reactive game board, typed end to end with data objects generated from PHP into TypeScript.
- **Rewards economy.** Streaks and badges earn Word Bucks, which unlock cosmetic extras without affecting the game itself.

## What I'd do next

- Short animated previews of the tile flips for this page
- Team leaderboards for friendly rivalry between departments
