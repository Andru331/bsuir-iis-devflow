import { expect, test } from '@playwright/test';

test('пользователь заполняет контактную форму и получает подтверждение', async ({ page }) => {
  const values = { name: 'Тестовый пользователь', email: 'demo@example.com', message: 'Нужен сайт для команды.' };
  let requestBody;
  await page.route('**/api/contact', async (route) => {
    expect(route.request().method()).toBe('POST');
    requestBody = route.request().postDataJSON();
    await route.fulfill({ status: 202, json: { accepted: true } });
  });

  await page.goto('/');
  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await page.getByLabel('Имя').fill(values.name);
  await page.getByLabel('Email').fill(values.email);
  await page.locator('textarea[name="message"]').fill(values.message);
  await page.getByRole('button', { name: 'Отправить' }).click();
  await expect(page.getByRole('status')).toHaveText('Сообщение отправлено.');
  expect(requestBody).toEqual(values);
});
