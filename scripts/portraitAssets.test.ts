import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  ALL_CHARACTERS,
  CHARACTER_CATEGORIES,
  CHARACTER_FALLBACK_IMAGES,
} from '../src/data/characterMirror/index.ts'

describe('Character Mirror local 3:4 portrait asset files', () => {
  it('verifies all 78 character portrait SVG files and 3 category fallback SVGs physically exist in public/ with 300x400 3:4 viewBox', () => {
    const publicDir = path.resolve(process.cwd(), 'public')

    for (const char of ALL_CHARACTERS) {
      const absPath = path.join(publicDir, char.imagePath.replace(/^\.\//, ''))
      expect(fs.existsSync(absPath), `Missing SVG asset: ${char.imagePath}`).toBe(true)
      const svgContent = fs.readFileSync(absPath, 'utf8')
      expect(svgContent).toContain('viewBox="0 0 300 400"')
      expect(svgContent).toContain(`aria-label="${char.name}"`)
    }

    for (const cat of CHARACTER_CATEGORIES) {
      const absFallback = path.join(publicDir, CHARACTER_FALLBACK_IMAGES[cat].replace(/^\.\//, ''))
      expect(fs.existsSync(absFallback), `Missing fallback SVG: ${CHARACTER_FALLBACK_IMAGES[cat]}`).toBe(true)
      const svgContent = fs.readFileSync(absFallback, 'utf8')
      expect(svgContent).toContain('viewBox="0 0 300 400"')
    }
  })
})
