import { expect, test } from '@playwright/test'
import events from './fixtures/events.json' with { type: 'json' }

const ACTIVITY = '/actividades/kochobo-carnaval-resistencia'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route(
    (url) => url.origin !== baseURL,
    (route) => route.abort(),
  )
  await page.route('**/rest/v1/events?**', (route) =>
    route.fulfill({ json: events }),
  )
})

test('crear la cuenta vuelve a la actividad y después se puede cerrar la sesión', async ({ page }) => {
  await page.goto(ACTIVITY)
  await page.locator('.strip-signup').first().click()

  await page.getByRole('button', { name: 'Crear cuenta' }).click()
  await expect(page.getByText('Escribí tu nombre.')).toBeVisible()
  await expect(page.getByLabel('Nombre')).toBeFocused()

  await page.getByLabel('Nombre').fill('Ana')
  await page.getByLabel('Correo').fill('ana@ejemplo.com')
  await page.getByLabel('Contraseña', { exact: true }).fill('clave-de-prueba')
  await page.getByRole('button', { name: 'Crear cuenta' }).click()
  await expect(page.getByRole('heading', { name: 'Revisá tu correo' })).toBeVisible()
  await expect(page.getByText('ana@ejemplo.com')).toBeVisible()

  await page.getByRole('button', { name: 'Simular que abrí el enlace' }).click()
  await expect(page).toHaveURL(ACTIVITY)

  await page.locator('.strip').getByRole('link', { name: 'Mi cuenta' }).click()
  await expect(page.getByLabel('Nombre')).toHaveValue('Ana')
  await page.getByLabel('Nombre').fill('Ana Paz')
  await page.getByRole('button', { name: 'Guardar nombre' }).click()
  await expect(page.getByText('Guardamos tu nombre.')).toBeVisible()

  await page.getByRole('button', { name: 'Cerrar sesión' }).click()
  await expect(page).toHaveURL('/')
  await expect(page.locator('.strip').getByRole('link', { name: 'Crear cuenta' })).toBeVisible()
})

test('iniciar sesión avisa si los datos no coinciden', async ({ page }) => {
  await page.goto('/account')
  await expect(page).toHaveURL('/login')

  await page.getByLabel('Correo').fill('error@ejemplo.com')
  await page.getByLabel('Contraseña', { exact: true }).fill('clave-de-prueba')
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page.getByRole('alert')).toHaveText('El correo o la contraseña no coinciden.')

  await page.getByLabel('Correo').fill('ana@ejemplo.com')
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page).toHaveURL('/account')
})

test('recuperar la contraseña termina en iniciar sesión', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('link', { name: 'Olvidé mi contraseña' }).click()
  // Las dos pantallas tienen un campo Correo: hay que esperar a la nueva.
  await expect(page.getByRole('heading', { name: 'Recuperar la contraseña' })).toBeVisible()
  await page.getByLabel('Correo').fill('ana@ejemplo.com')
  await page.getByRole('button', { name: 'Enviar enlace' }).click()
  await expect(page.getByText('Si hay una cuenta con ana@ejemplo.com')).toBeVisible()

  await page.getByRole('link', { name: 'Simular que abrí el enlace' }).click()
  await page.getByLabel('Contraseña nueva').fill('corta')
  await page.getByRole('button', { name: 'Guardar contraseña' }).click()
  await expect(page.getByLabel('Contraseña nueva')).toHaveAttribute('aria-invalid', 'true')

  await page.getByLabel('Contraseña nueva').fill('clave-de-prueba')
  await page.getByRole('button', { name: 'Guardar contraseña' }).click()
  await page.locator('main').getByRole('link', { name: 'Iniciar sesión' }).click()
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible()
})
