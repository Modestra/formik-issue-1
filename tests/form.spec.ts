// tests/form.spec.ts
import { test, expect } from '@playwright/test';

test.describe('FormValidation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Validating form submission view current data', async ({ page }) => {
        const textInput = page.getByLabel('Текст');
        const numberInput = page.getByLabel('Число');

        await textInput.fill('тест');
        await numberInput.fill('42');

        await page.getByRole('button', { name: 'Отправить' }).click();

        await expect(page.getByLabel('Отправленные данные')).toContainText(
            'тест'
        );
        await expect(page.getByLabel('Отправленные данные')).toContainText(
            '42'
        );
    });

    test('Validating form submission with invalid data', async ({ page }) => {
        const textInput = page.getByLabel('Текст');
        const numberInput = page.getByLabel('Число');

        await textInput.fill('');
        await numberInput.fill('-1');

        await page.getByRole('button', { name: 'Отправить' }).click();

        await expect(page.getByLabel('Отправленные данные')).not.toBeVisible();
    });

    test('Validating form submission with invalid data and then valid data', async ({
        page,
    }) => {
        const textInput = page.getByLabel('Текст');
        const numberInput = page.getByLabel('Число');

        await textInput.fill('тест');
        await numberInput.fill('42');

        await page.getByRole('button', { name: 'Отправить' }).click();

        await expect(page.getByLabel('Отправленные данные')).toContainText(
            'тест'
        );
        await expect(page.getByLabel('Отправленные данные')).toContainText(
            '42'
        );

        await textInput.fill('');
        await numberInput.fill('-1');

        await page.getByRole('button', { name: 'Отправить' }).click();

        await expect(page.getByLabel('Отправленные данные')).not.toBeVisible();
    });
});
