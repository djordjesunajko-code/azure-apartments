import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mkdir } from 'node:fs/promises'
import { en } from '../src/i18n/en'
import { sr } from '../src/i18n/sr'
import { el } from '../src/i18n/el'

const locales = [
  { code: 'en', tag: 'en', copy: en },
  { code: 'sr', tag: 'sr-Latn', copy: sr },
  { code: 'el', tag: 'el', copy: el },
] as const
const widths = [390, 430, 768, 1440]

async function assertImages(page: Page) {
  await page.locator('img').evaluateAll(async (images) => {
    await Promise.all(images.map((element) => {
      const image = element as HTMLImageElement
      image.loading = 'eager'
      return image.decode()
    }))
  })
}

function assertTranslations(english: unknown, translated: unknown) {
  if (typeof english === 'string') {
    expect(typeof translated).toBe('string')
    expect((translated as string).trim()).not.toBe('')
    expect((translated as string).match(/\{\w+\}/g)?.sort()).toEqual(english.match(/\{\w+\}/g)?.sort())
    return
  }
  expect(Object.keys(translated as object)).toEqual(Object.keys(english as object))
  Object.entries(english as object).forEach(([key, value]) => {
    assertTranslations(value, (translated as Record<string, unknown>)[key])
  })
}

test('all translation dictionaries have the English structure and interpolation tokens', () => {
  assertTranslations(en, sr)
  assertTranslations(en, el)
})

for (const { code, tag, copy } of locales) {
  for (const width of widths) {
    test.describe(`${code} at ${width}px`, () => {
      test.use({ viewport: { width, height: width <= 430 ? 844 : 900 }, hasTouch: width <= 430 })

      test('renders localized content, navigation, photos and accessibility landmarks', async ({ page }) => {
        const errors: string[] = []
        page.on('pageerror', (error) => errors.push(error.message))
        await page.goto(`?lang=${code}`)
        await expect(page.locator('html')).toHaveAttribute('lang', tag)
        await expect(page).toHaveTitle(copy.seo.title)
        await expect(page.locator('meta[name=description]')).toHaveAttribute('content', copy.seo.description)
        await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow')
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(copy.hero.title.join(' '))
        await expect(page.getByText(copy.contact.disclaimer, { exact: true })).toBeVisible()

        const mobile = width <= 1080
        for (const [section, name] of Object.entries(copy.nav)) {
          if (mobile) await page.getByRole('button', { name: copy.a11y.menu }).click()
          await page.getByRole('navigation', { name: copy.a11y.nav }).getByRole('link', { name, exact: true }).click()
          await expect(page).toHaveURL(new RegExp('#' + section + '$'))
          await expect(page.locator('#' + section)).toBeInViewport()
          if (mobile) await expect(page.getByRole('button', { name: copy.a11y.menu })).toHaveAttribute('aria-expanded', 'false')
        }
        await assertImages(page)
        await page.evaluate(() => document.fonts.ready)

        const font = await page.locator('h1').evaluate((heading) => getComputedStyle(heading).fontFamily)
        expect(font.split(',')[0].replace(/['"]/g, '').trim()).toBe(code === 'el' ? 'Noto Serif Variable' : 'Playfair Display Variable')
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        expect(errors).toEqual([])

        if (width === 390 || width === 1440) {
          await page.getByRole('link', { name: copy.footer.top, exact: true }).click()
          const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
          expect(scan.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target }) => target) }))).toEqual([])
        }

        if (process.env.AZURE_SCREENSHOTS && (width === 390 || width === 1440)) {
          const directory = process.env.AZURE_SCREENSHOTS
          await mkdir(directory, { recursive: true })
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
          await expect(page.locator('.site-header')).not.toHaveClass(/is-solid/)
          if (width === 1440) await expect(page.locator('.nav-menu nav a').first()).toHaveCSS('color', 'rgb(255, 255, 255)')
          await page.screenshot({ path: `${directory}/${code}-${width}.jpg`, type: 'jpeg', quality: 86, fullPage: true })
        }
      })
    })
  }
}

test('defaults to English, switches in place and persists a saved language', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.getByRole('navigation', { name: en.a11y.nav }).getByRole('link', { name: en.nav.about }).click()
  const scroll = await page.evaluate(() => window.scrollY)
  await page.getByRole('combobox', { name: en.a11y.language }).selectOption('sr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'sr-Latn')
  await expect(page).toHaveURL(/\?lang=sr#about$/)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scroll)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'sr-Latn')
  await page.goto('./?lang=invalid')
  await expect(page.locator('html')).toHaveAttribute('lang', 'sr-Latn')
  await page.goto('./?lang=el#gallery')
  await expect(page.locator('html')).toHaveAttribute('lang', 'el')
  await expect(page.locator('#gallery h2')).toBeInViewport()
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('lang', 'el')
})

test('mobile menu language selector and Escape keep focus accessible', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 })
  await page.goto('./')
  await page.getByRole('button', { name: en.a11y.menu }).click()
  const select = page.getByRole('combobox', { name: en.a11y.language })
  await expect(select.locator('option')).toHaveText(['🇬🇧 English', '🇷🇸 Srpski', '🇬🇷 Ελληνικά'])
  await select.selectOption('el')
  await expect(page.getByRole('combobox', { name: el.a11y.language })).toHaveValue('el')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: el.a11y.menu })).toBeFocused()
})

test('gallery supports arrow keys, wrapping, dismissal, and focus restoration', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('./')
  const opener = page.getByRole('button', { name: new RegExp(en.gallery.photos[0].caption) })
  await opener.click()
  const dialog = page.getByRole('dialog', { name: en.gallery.title })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: en.a11y.close })).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(dialog.getByRole('img')).toHaveAttribute('alt', en.gallery.photos[6].alt)
  await dialog.getByRole('button', { name: en.a11y.next }).click()
  await expect(dialog.getByRole('img')).toHaveAttribute('alt', en.gallery.photos[0].alt)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(opener).toBeFocused()
})

test.describe('touch gallery', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

  test('swipes between photos and provides touch controls', async ({ page }) => {
    await page.goto('./?lang=sr')
    await page.getByRole('button', { name: new RegExp(sr.gallery.photos[0].caption) }).tap()
    const dialog = page.getByRole('dialog')
    await dialog.locator('figure').evaluate((target) => {
      // Desktop WebKit does not expose a constructible Touch in its touch emulation.
      const start = { identifier: 1, target, clientX: 250, clientY: 350 }
      const end = { identifier: 1, target, clientX: 90, clientY: 355 }
      const startEvent = new Event('touchstart', { bubbles: true })
      Object.defineProperties(startEvent, { touches: { value: [start] }, changedTouches: { value: [start] } })
      const endEvent = new Event('touchend', { bubbles: true })
      Object.defineProperties(endEvent, { touches: { value: [] }, changedTouches: { value: [end] } })
      target.dispatchEvent(startEvent)
      target.dispatchEvent(endEvent)
    })
    await expect(dialog.getByRole('img')).toHaveAttribute('alt', sr.gallery.photos[1].alt)
    await dialog.getByRole('button', { name: sr.a11y.previous }).tap()
    await expect(dialog.getByRole('img')).toHaveAttribute('alt', sr.gallery.photos[0].alt)
    await dialog.getByRole('button', { name: sr.a11y.close }).tap()
    await expect(dialog).toHaveCount(0)
  })
})

test('apartment, email, telephone and WhatsApp actions open safe local previews', async ({ page, context, browserName }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('./?lang=el')
  await page.getByRole('link', { name: el.hero.explore }).click()
  await expect(page).toHaveURL(/#apartments$/)
  await page.getByRole('button', { name: new RegExp(el.stays.rooms[2].name) }).click()
  const dialog = page.getByRole('dialog', { name: el.contact.dialogTitle })
  await expect(dialog.locator('blockquote')).toContainText(el.stays.rooms[2].name)

  if (browserName === 'chromium') {
    await dialog.getByRole('button', { name: el.contact.copy }).click()
    await expect(dialog.getByRole('status')).toHaveText(el.contact.copied)
  }

  await page.keyboard.press('Escape')
  await page.getByRole('link', { name: el.hero.contact, exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)

  const contact = page.locator('#contact')
  for (const name of [el.contact.email, el.contact.phone, el.contact.chat, el.contact.cta]) {
    await contact.getByRole('button', { name: new RegExp(name) }).click()
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('blockquote')).toContainText(el.contact.dialogMessage)
    await dialog.getByRole('button', { name: el.a11y.close }).click()
    await expect(dialog).toHaveCount(0)
  }

  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"], a[href*="wa.me"]')).toHaveCount(0)
})
