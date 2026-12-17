import { test as base, expect } from "@playwright/test";
import { HomePage } from "../pageobjects/HomePage";
import { InventoryPage } from "../pageobjects/InventoryPage";

type AppFixtures = {
  homePage: HomePage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<AppFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };
