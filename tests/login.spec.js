const { test, expect } = require('@playwright/test');

test('Test đăng nhập thành công', async ({ page }) => {
    await page.goto('http://localhost/Demo/login.php');

    await page.fill('#username', 'admin');
    await page.fill('#password', '123456');

    await page.click('#loginButton');

    await expect(page.locator('#message'))
        .toHaveText('Đăng nhập thành công!');
});