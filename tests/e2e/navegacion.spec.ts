import { expect, test } from '@playwright/test'

test('la home carga sin iniciar sesión', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Entrea' })).toBeVisible()
})

test('las páginas de acceso cargan por separado', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible()

  await page.goto('/register')
  await expect(page.getByRole('heading', { name: 'Crear cuenta' })).toBeVisible()
})

test('una ruta inexistente muestra la página 404', async ({ page }) => {
  await page.goto('/no-existe')
  await expect(page.getByRole('heading', { name: 'No encontramos esta página' })).toBeVisible()
})
