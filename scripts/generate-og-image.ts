/**
 * Renders the social preview card (og:image / twitter:image) to public/og-image.png.
 * 1200×630 is the size Facebook, LinkedIn, X, and Discord all crop to cleanly.
 * It sits at the site root rather than in /images/, which robots.txt blocks.
 *
 * Text is drawn with system fonts, so re-run on a Mac (Georgia stands in for Fraunces).
 * Run: npm run og-image
 */
import { readFileSync } from 'node:fs'
import sharp from 'sharp'

const root = new URL('../', import.meta.url)
const avatar = readFileSync(new URL('public/images/avatar.svg', root))

const width = 1200
const height = 630
const avatarSize = 340

// Colours from main.css: burgundy-950 background, burgundy-800 glow, sand-50 text,
// and the dark-mode terracotta accent
const background = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <radialGradient id="glow" cx="78%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#8b0d2e" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#8b0d2e" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#1f0a10" />
  <rect width="100%" height="100%" fill="url(#glow)" />
  <rect x="80" y="150" width="64" height="6" rx="3" fill="#e2725b" />
  <text x="80" y="275" font-family="Georgia, serif" font-weight="600" font-size="104" fill="#fbf8f3">Millie</text>
  <text x="80" y="355" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="44" fill="#ede4d5">Full-stack engineer</text>
  <text x="80" y="420" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="32" fill="#cdbb9f">PHP/Laravel and TypeScript/Vue.js</text>
  <text x="80" y="530" font-family="Menlo, monospace" font-size="28" fill="#e2725b">portfolio.mdarc.dev</text>
</svg>`

const avatarPng = await sharp(avatar).resize(avatarSize, avatarSize).png().toBuffer()

await sharp(Buffer.from(background))
  .composite([{ input: avatarPng, left: width - avatarSize - 110, top: (height - avatarSize) / 2 }])
  .png({ compressionLevel: 9 })
  .toFile(new URL('public/og-image.png', root).pathname)

console.log('Wrote public/og-image.png')
