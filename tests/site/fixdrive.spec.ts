/**
 * Customer-specific browser tests – Fix & Drive Oy.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test, type Page } from '@playwright/test'
import { pages, ready, url } from '../starter/helpers'

const FIRST_SCREENS = [
  { width: 1366, height: 768 },
  { width: 1280, height: 720 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
]

/** Bottom of the usable first screen: above the phone call bar when it is shown. */
const usableBottom = (page: Page) =>
  page.evaluate(() => {
    const bar = document.querySelector('[data-call-bar]')
    const r = bar?.getBoundingClientRect()
    return r && r.height > 0 && getComputedStyle(bar!).display !== 'none' ? r.top : innerHeight
  })

const boxes = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON() as DOMRect))

test.describe('home hero – first screen', () => {
  test.skip(({ isMobile }) => isMobile, 'sets its own viewports')
  for (const vp of FIRST_SCREENS) {
    test(`H1, lead, CTAs and status fit at ${vp.width}×${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp)
      await page.goto(url('/'))
      await ready(page)
      await page.waitForSelector('[data-hero] [data-open-status]:not([data-open-status="pending"])')
      const bottom = await usableBottom(page)
      for (const sel of ['#hero-title', '[data-hero] .btn', '[data-hero] [data-open-status]']) {
        for (const b of await boxes(page, sel)) {
          expect(b.top, `${sel} top`).toBeGreaterThanOrEqual(0)
          expect(b.bottom, `${sel} bottom`).toBeLessThanOrEqual(bottom)
          expect(b.left).toBeGreaterThanOrEqual(0)
          expect(b.right).toBeLessThanOrEqual(vp.width)
        }
      }
    })
  }

  for (const vp of [{ width: 1920, height: 1080 }, { width: 1536, height: 864 }, { width: 1024, height: 768 }, ...FIRST_SCREENS]) {
    test(`the logo roofline in the hero is not clipped at ${vp.width}×${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp)
      await page.goto(url('/'))
      await ready(page)
      const hero = (await boxes(page, '[data-hero]'))[0]
      const line = (await boxes(page, '[data-hero] .hero-roofline'))[0]
      expect(line.top).toBeGreaterThanOrEqual(hero.top + 12)
      expect(line.left).toBeGreaterThanOrEqual(hero.left + 12)
      expect(line.right).toBeLessThanOrEqual(hero.right - 12)
      // It never overlaps the heading text.
      const h1 = (await boxes(page, '#hero-title'))[0]
      expect(line.bottom).toBeLessThanOrEqual(h1.top)
    })
  }
})

test.describe('service selector', () => {
  const below = (page: Page) => page.locator('[data-selector="services"]').evaluate((el) => (el.closest('section')!.nextElementSibling as HTMLElement).getBoundingClientRect().top + scrollY)

  for (const vp of [{ width: 1366, height: 900 }, { width: 390, height: 844 }]) {
    test(`selecting any service never moves the page below it (${vp.width} px)`, async ({ page }) => {
      await page.setViewportSize(vp)
      await page.goto(url('/'))
      await ready(page)
      const tabs = page.locator('[data-service-tab]')
      const start = await below(page)
      const n = await tabs.count()
      for (let i = 0; i < n; i++) {
        await tabs.nth(i).click()
        await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
        expect(await below(page)).toBe(start)
      }
      // Keyboard: arrows and Home/End select and move focus.
      await tabs.nth(n - 1).focus()
      await page.keyboard.press('Home')
      await expect(tabs.first()).toBeFocused()
      await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
      await page.keyboard.press('ArrowDown')
      await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
      expect(await below(page)).toBe(start)
    })
  }

  test('mouse hover previews a service without selecting it, and leaving restores the selection', async ({ page, isMobile }) => {
    test.skip(isMobile, 'mouse only')
    await page.setViewportSize({ width: 1366, height: 900 })
    await page.goto(url('/'))
    await ready(page)
    const visiblePanel = () => page.locator('[data-service-panel]:not([inert])').getAttribute('data-service-panel')
    expect(await visiblePanel()).toBe('huolto')
    await page.locator('[data-service-tab="jarrut"]').hover()
    await expect.poll(visiblePanel).toBe('jarrut')
    await expect(page.locator('[data-service-tab="jarrut"]')).toHaveAttribute('aria-selected', 'false')
    await expect(page.locator('[data-service-tab="huolto"]')).toHaveAttribute('aria-selected', 'true')
    // The preview stays while the pointer moves into the content …
    await page.locator('[data-service-panel="jarrut"] h3').hover()
    expect(await visiblePanel()).toBe('jarrut')
    // … and returns to the selected service when the pointer leaves the selector.
    await page.mouse.move(5, 5)
    await expect.poll(visiblePanel).toBe('huolto')
  })
})

test.describe('contact page', () => {
  test('the inquiry form is the first content after the page heading', async ({ page }) => {
    await page.goto(url('/yhteystiedot'))
    await ready(page)
    const order = await page.evaluate(() => [...document.querySelectorAll('#main > *')].map((el) => (el.id || el.querySelector('h1') ? el.id || 'heading' : el.tagName)))
    expect(order[0]).toBe('heading')
    expect(order[1]).toBe('lomake')
  })

  test('a service link preselects the service, and the demo sends nothing', async ({ page }) => {
    const external: string[] = []
    page.on('request', (r) => {
      if (!r.url().startsWith(new URL(page.url() || 'http://localhost').origin) && !r.url().startsWith('data:')) external.push(r.url())
    })
    await page.goto(url('/yhteystiedot?palvelu=jarrut#lomake'))
    await ready(page)
    const select = page.locator('form[data-form] select')
    await expect(select).toHaveValue('jarrut')
    external.length = 0
    await page.locator('form[data-form] textarea').fill('Jarrut kirskuvat edestä.')
    await page.locator('form[data-form] input[autocomplete="name"]').fill('Testi Asiakas')
    await page.locator('form[data-form] input[type="tel"]').fill('040 123 4567')
    await page.waitForTimeout(1600)
    await page.locator('form[data-form] button[type="submit"]').click()
    await expect(page.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
    expect(external).toEqual([])
  })

  test('the map loads only on request and points to the workshop', async ({ page }) => {
    await page.goto(url('/yhteystiedot'))
    await ready(page)
    await expect(page.locator('iframe')).toHaveCount(0)
    await page.getByRole('button', { name: 'Näytä kartta' }).first().click()
    await expect(page.locator('iframe').first()).toHaveAttribute('src', /62\.7488509,29\.8058573/)
  })
})

test('the live status appears on the home and contact pages', async ({ page }) => {
  for (const path of ['/', '/yhteystiedot']) {
    await page.goto(url(path))
    await ready(page)
    await expect(page.locator('[data-open-status]').first()).not.toHaveAttribute('data-open-status', 'pending')
    await expect(page.locator('[data-open-status]').first()).toContainText('Palvelemme')
  }
})

test.describe('word breaks in display text', () => {
  test.skip(({ isMobile }) => isMobile, 'sets its own viewports')
  test.setTimeout(120_000)
  for (const width of [320, 360, 390, 768, 1024, 1366]) {
    test(`no word is split across lines at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const route of pages) {
        await page.goto(url(route.path))
        await ready(page)
        const broken = await page.evaluate(() => {
          const out: string[] = []
          for (const el of document.querySelectorAll('h1, h2, h3, .btn, .tag, .price, nav a, [data-call-bar] a, label, legend, dt, dd')) {
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
            for (let n = walker.nextNode(); n; n = walker.nextNode()) {
              const text = n.textContent ?? ''
              for (const m of text.matchAll(/[^\s\u00a0]+/g)) {
                if (m[0].length < 2) continue
                const range = document.createRange()
                range.setStart(n, m.index)
                range.setEnd(n, m.index + m[0].length)
                const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)))
                if (lines.size > 1 && !m[0].includes('-') && !m[0].includes('@')) out.push(m[0])
              }
            }
          }
          return out
        })
        expect(broken, route.path).toEqual([])
      }
    })
  }
})

test('nothing links to or loads from the old website', () => {
  const files: string[] = []
  const walk = (d: string) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(html|js|css|json|xml|txt)$/.test(f)) files.push(p)
    }
  }
  walk('dist')
  for (const f of files) expect(readFileSync(f, 'utf8'), f).not.toMatch(/fixdrive\.fi/i)
})
