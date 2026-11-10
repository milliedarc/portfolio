/**
 * Renders my Word Guesser avatar (data/avatar.json) to public/images/avatar.svg.
 * Uses the same DiceBear options as the game's generateAvatarFromConfig(), so it looks identical.
 *
 * Run: npm run avatar
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { createAvatar } from '@dicebear/core'
import * as avataaars from '@dicebear/avataaars'

type AvatarConfig = Record<string, string>

const root = new URL('../', import.meta.url)
const config = JSON.parse(readFileSync(new URL('data/avatar.json', root), 'utf8')) as AvatarConfig

const options: avataaars.Options = {
  style: ['circle'],
  topProbability: 100,
  accessoriesProbability: 100,
  facialHairProbability: 100,
  base: ['default'],
  nose: ['default']
}

for (const [key, value] of Object.entries(config)) {
  if (value) (options as Record<string, string[]>)[key] = [value]
}

const svg = createAvatar(avataaars, options).toString()
writeFileSync(new URL('public/images/avatar.svg', root), svg)
console.log(`Wrote public/images/avatar.svg (${svg.length} bytes)`)
