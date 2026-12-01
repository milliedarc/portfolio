/**
 * Publishes project screenshots: downsizes each original, tiles a faint diagonal
 * "© Millie D" watermark across it, embeds copyright metadata, and saves it as WebP.
 *
 *   screenshots/<project>/<name>.png  →  public/images/projects/<project>/<name>.webp
 *
 * The originals in screenshots/ are gitignored (the repo is public), so only
 * watermarked copies are ever committed or deployed.
 *
 * Run: npm run screenshots
 */
import { mkdirSync, readdirSync, rmSync } from 'node:fs'
import { basename, dirname, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = join(root, 'screenshots')
const outputDir = join(root, 'public/images/projects')

const MARK = '© Millie D'
const OWNER = 'Millie D'
/** Wide enough for a sharp enlarged view, small enough that a copy isn't print quality */
const MAX_WIDTH = 1920
const QUALITY = 82
/** Kept faint so it doesn't fight the UI; the dark outline keeps it legible on light screens */
const FILL_OPACITY = 0.08
const STROKE_OPACITY = 0.06

function listImages(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return listImages(path)
    return /\.(png|jpe?g)$/i.test(entry.name) ? [path] : []
  })
}

/** An SVG the size of the image, tiled with rotated, staggered copies of the mark */
function watermarkSvg(width: number, height: number): Buffer {
  // Scale with the image's diagonal so desktop and phone shots look alike on the page
  const fontSize = Math.round(Math.hypot(width, height) * 0.02)
  const tileWidth = fontSize * 16
  const tileHeight = fontSize * 8
  const text = (x: number, y: number) =>
    `<text x="${x}" y="${y}" text-anchor="middle">${MARK}</text>`

  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs>
        <pattern id="mark" width="${tileWidth}" height="${tileHeight}"
          patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <g font-family="Helvetica, Arial, sans-serif" font-size="${fontSize}" font-weight="600"
            fill="#fff" fill-opacity="${FILL_OPACITY}"
            stroke="#000" stroke-opacity="${STROKE_OPACITY}" stroke-width="${Math.max(1, fontSize / 24)}">
            ${text(tileWidth / 4, tileHeight / 4)}
            ${text((tileWidth * 3) / 4, (tileHeight * 3) / 4)}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mark)"/>
    </svg>`)
}

const sources = listImages(sourceDir)
if (!sources.length) {
  console.error(`No screenshots found in ${relative(root, sourceDir)}/`)
  process.exit(1)
}

// Rebuild from scratch so deleted or renamed originals don't linger in public/.
// This deletes everything in public/images/projects/, so only generated screenshots
// belong there: keep hand-made images elsewhere (the award film poster lives in public/videos/).
rmSync(outputDir, { recursive: true, force: true })

const year = new Date().getFullYear()

for (const source of sources) {
  const rel = relative(sourceDir, source)
  const target = join(outputDir, dirname(rel), `${basename(rel, extname(rel))}.webp`)
  mkdirSync(dirname(target), { recursive: true })

  // Resize first so the mark is sized for the published image, not the original
  const resized = await sharp(source)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true })
  const { width, height } = resized.info

  await sharp(resized.data)
    .composite([{ input: watermarkSvg(width, height) }])
    .withExif({
      IFD0: {
        Artist: OWNER,
        Copyright: `© ${year} ${OWNER}. All rights reserved. Not for reuse without permission.`
      }
    })
    .webp({ quality: QUALITY })
    .toFile(target)

  console.log(`${relative(root, target)}  ${width}×${height}`)
}

console.log(`\nWatermarked ${sources.length} screenshots`)
