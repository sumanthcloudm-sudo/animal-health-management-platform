import { expect, test } from '@playwright/test';

test('staff can register and find an animal patient, then sign out', async ({ page }) => {
  const username = `e2e-${Date.now()}`;
  const animalName = `Demo Patient ${Date.now()}`;

  await page.goto('/');
  await page.getByRole('button', { name: 'New staff member? Create account' }).click();
  await expect(page.getByRole('heading', { name: 'Create staff account' })).toBeVisible();

  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill('StrongPassword123!');
  await page.getByRole('button', { name: 'Create staff account' }).click();

  await expect(page.getByRole('heading', { name: 'Good morning, Doctor' })).toBeVisible();
  await page.getByRole('button', { name: 'Animal patients' }).click();
  await expect(page.getByRole('heading', { name: 'Animal patients' }).first()).toBeVisible();

  await page.getByRole('button', { name: 'Register patient' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'Register an animal' })).toBeVisible();
  await dialog.getByLabel('Animal name').fill(animalName);
  await dialog.getByLabel('Species').selectOption('DOG');
  await dialog.getByLabel('Breed').fill('Mixed breed');
  await dialog.getByLabel('Owner name').fill('Synthetic Demo Owner');
  await dialog.getByLabel('Phone').fill('9000000000');
  await dialog.getByRole('button', { name: 'Save patient' }).click();

  await expect(page.getByRole('row').filter({ hasText: animalName })).toBeVisible();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
});
