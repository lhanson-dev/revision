import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'

test('#864 retired standalone activity styles cannot regain a live source consumer', () => {
  const root = new URL('../../src/', import.meta.url)
  const retired = /home-quick-check\.css|home-quick-check__|\bhome-focused-(?:activity|back(?:-icon)?|card|heading|labels|practice|result|answer|rating|actions|options)\b/
  const consumers = readdirSync(root, { recursive: true }).filter(file =>
    typeof file === 'string' && /\.(tsx?|css)$/.test(file) && !/\.test\.tsx?$/.test(file),
  ).flatMap(file => retired.test(readFileSync(new URL(String(file).replaceAll('\\', '/'), root), 'utf8')) ? [file] : [])
  expect(consumers).toEqual([])
})
