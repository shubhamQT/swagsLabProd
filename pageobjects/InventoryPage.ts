import type { Page } from "@playwright/test";
import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectPageTitle,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";

export class InventoryPage {
  private static readonly L = {
    title: { strategy: 'css' as const, value: '[data-test="title"]', actionKind: 'generic' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async getPageUrl(): Promise<string> {
    return this.page.url();
  }

  /** Assert current URL matches an expected string, regex, or path. */
  async expectPageUrl(expected: string | RegExp, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectPageUrl(this.page, expected, timeoutMs, soft);
  }

  /** Verify we navigated to this page's URL (captured at record time). */
  async verifyOnPageUrl(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectPageUrl(this.page, /\/inventory\.html(?:[?#]|$)/, timeoutMs, soft);
  }

  async clickTitle(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InventoryPage.L.title));
  }

  async hoverTitle(): Promise<void> {
    await hoverWhenVisible(webLocator(this.page, InventoryPage.L.title));
  }

  async expectTitleVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InventoryPage.L.title), timeoutMs, soft);
  }

  async expectTitleHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, InventoryPage.L.title), timeoutMs, soft);
  }

  async waitForTitleVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, InventoryPage.L.title), timeoutMs);
  }

  async waitForTitleHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, InventoryPage.L.title), timeoutMs);
  }

  async expectTitleEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, InventoryPage.L.title), timeoutMs, soft);
  }

  async expectTitleDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, InventoryPage.L.title), timeoutMs, soft);
  }

  async expectTitleText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, InventoryPage.L.title), expected, timeoutMs, soft);
  }

  async expectTitleContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, InventoryPage.L.title), substring, timeoutMs, soft);
  }

  async scrollTitleIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InventoryPage.L.title));
  }


  async doubleClickTitle(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InventoryPage.L.title));
  }

  async longPressTitle(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InventoryPage.L.title));
  }

  async expectTitleValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InventoryPage.L.title), value, timeoutMs);
  }

  async expectTitleChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InventoryPage.L.title), timeoutMs);
  }

  async expectTitleUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InventoryPage.L.title), timeoutMs);
  }

  async expectTitleFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InventoryPage.L.title), timeoutMs);
  }

  async expectTitleCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InventoryPage.L.title), count, timeoutMs);
  }

}
