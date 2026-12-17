import { test, expect } from '@support/fixtures';
import env from '@support/env';

test('logginTest', { tag: ["@recorder-import","@P1","@case-logginTest-1797511792681","@req-e2554dc4-4df6-4815-93ca-fde75eae064b"] }, async ({ page, homePage, inventoryPage }) => {
  await test.step('Navigate to URL — Navigate to /', async () => {
    await page.goto('/');
  });
  await test.step('Verify URL contains "/"', async () => {
    await homePage.verifyOnPageUrl();
  });
  await test.step('Fill — Enter "standard_user" in "Username"', async () => {
    await homePage.fillUserName('standard_user');
  });
  await test.step('Fill — Enter "secret_sauce" in "Password"', async () => {
    await homePage.fillPassword('secret_sauce');
  });
  await test.step('Click — Click "login-button"', async () => {
    await homePage.clickLoginButton();
  });
  await test.step('Verify URL contains "/inventory.html"', async () => {
    await inventoryPage.verifyOnPageUrl();
  });
  await test.step('Wait until visible — Wait until "Products" is visible', async () => {
    await inventoryPage.waitForTitleVisible();
  });
});
