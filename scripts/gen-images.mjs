// Rasterizes the SVG brand assets into PNGs (logo + favicons).
// Run with: npm run gen:images
import sharp from 'sharp'

const tasks = [
  // Transparent wordmark logo @ 2x for crisp headers/footers
  { in: 'public/logo.svg', out: 'public/logo.png', opts: { density: 384 }, resize: { height: 320 } },
  // Favicons
  { in: 'public/favicon.svg', out: 'public/favicon-16.png', opts: { density: 384 }, resize: { width: 16, height: 16 } },
  { in: 'public/favicon.svg', out: 'public/favicon-32.png', opts: { density: 384 }, resize: { width: 32, height: 32 } },
  { in: 'public/favicon.svg', out: 'public/favicon-192.png', opts: { density: 384 }, resize: { width: 192, height: 192 } },
  { in: 'public/favicon.svg', out: 'public/apple-touch-icon.png', opts: { density: 384 }, resize: { width: 180, height: 180 } },
]

for (const t of tasks) {
  await sharp(t.in, t.opts).resize({ ...t.resize, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(t.out)
  console.log('✓', t.out)
}
console.log('Done.')
