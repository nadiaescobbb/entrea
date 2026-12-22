import { expect, test } from '@playwright/test'
import events from './fixtures/events.json' with { type: 'json' }

// Los eventos cargados son de 2027: se fija la fecha para que no venzan.
test.beforeEach(async ({ page, baseURL }) => {
  // Sin fotos ni tipografías externas: las pruebas no dependen de internet.
  await page.route(
    (url) => url.origin !== baseURL,
    (route) => route.abort(),
  )
  await page.route('**/rest/v1/events?**', (route) =>
    route.fulfill({ json: events }),
  )
  await page.clock.setFixedTime(new Date('2027-01-05T15:00:00-03:00'))
})

test('la home carga sin iniciar sesión', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Qué hacer gratis en Argentina' }),
  ).toBeVisible()
  await expect(page.locator('#actividades article')).toHaveCount(9)
})

test('buscar sin tildes filtra y queda en la dirección', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('searchbox').fill('resistencia')
  await page.getByRole('button', { name: 'Buscar' }).click()
  await expect(page).toHaveURL(/buscar=resistencia/)
  await expect(page.locator('#actividades article')).toHaveCount(2)

  await page.reload()
  await expect(page.locator('#actividades article')).toHaveCount(2)

  await page.getByRole('button', { name: 'Borrar filtros' }).click()
  await expect(page.getByRole('searchbox')).toHaveValue('')
  await expect(page.locator('#actividades article')).toHaveCount(9)
})

test('sin resultados ofrece ver todo', async ({ page }) => {
  await page.goto('/?provincia=Formosa')
  await expect(page.getByText('No hay nada cargado con esos filtros')).toBeVisible()
  await page.getByRole('button', { name: 'Ver toda Argentina' }).click()
  await expect(page.locator('#actividades article')).toHaveCount(9)
})

test('una tarjeta abre la actividad y se puede volver a la búsqueda', async ({ page }) => {
  await page.goto('/?buscar=kochobo')
  await page.locator('#actividades article').click()
  await expect(page.getByRole('heading', { level: 1, name: 'Kochobo Carnaval' })).toBeVisible()
  await expect(page).toHaveTitle('Kochobo Carnaval | Entrea')

  await page.goBack()
  await expect(page).toHaveURL(/buscar=kochobo/)
  await expect(page.locator('#actividades article')).toHaveCount(1)
})

test('la ficha vuelve a la lista con los filtros elegidos', async ({ page }) => {
  await page.goto('/?provincia=Chaco')
  await page.locator('#actividades article').first().click()
  await expect(page.getByRole('heading', { level: 2, name: 'Más actividades' })).toBeVisible()

  // También después de pasar por una actividad relacionada
  await page.locator('article article, section article').first().click()
  await page.getByRole('link', { name: 'Volver a las actividades' }).click()
  await expect(page).toHaveURL(/provincia=Chaco/)
  await expect(page.locator('#actividades article')).toHaveCount(2)
})

test('la ficha avisa si el evento ya pasó', async ({ page }) => {
  await page.goto('/actividades/ano-nuevo-blanco-santa-rosa-de-calamuchita')
  await expect(page.getByText('Este evento ya pasó')).toBeVisible()

  await page.goto('/actividades/kochobo-carnaval-resistencia')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByText('Este evento ya pasó')).toBeHidden()
})

test('si la base no responde avisa y permite probar de nuevo', async ({ page }) => {
  let working = false
  await page.route('**/rest/v1/events?**', (route) =>
    working ? route.fulfill({ json: events }) : route.abort(),
  )
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: 'No pudimos cargar las actividades' }),
  ).toBeVisible({ timeout: 15_000 })

  working = true
  await page.getByRole('button', { name: 'Probar de nuevo' }).click()
  await expect(page.locator('#actividades article')).toHaveCount(9)
})

test('una página abierta desde cero no hereda la posición de otra', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.locator('#que-es-entrea').scrollIntoViewIfNeeded()
  await page.goto('/actividades/kochobo-carnaval-resistencia')
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()

  await page.goto('/#provincias')
  await expect(page.getByRole('heading', { name: 'Por provincia' })).toBeInViewport()
})

test('el menú del celular se abre, se cierra con Escape y lleva a la sección', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menú' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Menú' })).toBeFocused()

  await page.getByRole('button', { name: 'Menú' }).click()
  await page
    .getByRole('navigation', { name: 'Menú' })
    .getByRole('link', { name: 'Provincias' })
    .click()
  await expect(page.getByRole('heading', { name: 'Por provincia' })).toBeInViewport()
  await expect(page.getByRole('button', { name: 'Menú' })).toBeVisible()
})

test('las opciones de la navegación entran y miden lo mismo en todos los anchos', async ({ page }) => {
  await page.goto('/')
  for (const width of [320, 360, 414, 560, 800, 980, 1024, 1239, 1240, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    const { fits, difference } = await page.locator('.strip').evaluate((strip) => {
      const items = [...strip.querySelectorAll<HTMLElement>('a, button')]
      const widths = items
        .filter((item) => item.offsetParent)
        .map((item) => item.getBoundingClientRect().width)
      return {
        fits:
          strip.scrollWidth <= strip.clientWidth &&
          items.every((item) => item.scrollWidth <= item.clientWidth + 1),
        difference: Math.max(...widths) - Math.min(...widths),
      }
    })
    expect(fits, `${width}px`).toBe(true)
    expect(difference, `${width}px`).toBeLessThan(1)
    // Lo que no entra en la tira tiene que estar en el menú.
    await expect(page.getByRole('button', { name: 'Menú' })).toBeVisible({
      visible: width < 1240,
    })
  }
  await page.getByRole('link', { name: 'Crear cuenta' }).click()
  await expect(page.getByRole('heading', { name: 'Crear cuenta' })).toBeVisible()
})

test('las páginas de acceso cargan por separado', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible()

  await page.goto('/register')
  await expect(page.getByRole('heading', { name: 'Crear cuenta' })).toBeVisible()
})

test('una ruta o una actividad inexistente muestra la página 404', async ({ page }) => {
  for (const path of ['/no-existe', '/actividades/no-existe']) {
    await page.goto(path)
    await expect(
      page.getByRole('heading', { name: 'No encontramos esta página' }),
    ).toBeVisible()
  }
})
