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

export class HomePage {
  private static readonly L = {
    userName: { strategy: 'label' as const, value: 'Username', role: 'textbox', actionKind: 'textbox' as const },
    password: { strategy: 'label' as const, value: 'Password', role: 'textbox', actionKind: 'textbox' as const },
    loginButton: { strategy: 'css' as const, value: '[name="login-button"]', role: 'button', actionKind: 'button' as const },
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
    await expectPageUrl(this.page, /\/(?:[?#]|$)/, timeoutMs, soft);
  }

  async fillUserName(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, HomePage.L.userName), value);
  }

  async clearUserName(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, HomePage.L.userName));
  }

  async getUserNameValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.userName));
  }

  async typeTextUserName(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, HomePage.L.userName), value);
  }

  async clickUserName(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.userName));
  }

  async expectUserNameVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.userName), timeoutMs, soft);
  }

  async expectUserNameHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.userName), timeoutMs, soft);
  }

  async waitForUserNameVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, HomePage.L.userName), timeoutMs);
  }

  async waitForUserNameHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, HomePage.L.userName), timeoutMs);
  }

  async expectUserNameEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.userName), timeoutMs, soft);
  }

  async expectUserNameDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.userName), timeoutMs, soft);
  }

  async expectUserNameText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.userName), expected, timeoutMs, soft);
  }

  async expectUserNameValue(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.userName), expected, timeoutMs, soft);
  }

  async expectUserNameFocused(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.userName), timeoutMs, soft);
  }

  async scrollUserNameIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.userName));
  }

  async fillPassword(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, HomePage.L.password), value);
  }

  async clearPassword(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, HomePage.L.password));
  }

  async getPasswordValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, HomePage.L.password));
  }

  async typeTextPassword(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, HomePage.L.password), value);
  }

  async clickPassword(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.password));
  }

  async expectPasswordVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.password), timeoutMs, soft);
  }

  async expectPasswordHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.password), timeoutMs, soft);
  }

  async waitForPasswordVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, HomePage.L.password), timeoutMs);
  }

  async waitForPasswordHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, HomePage.L.password), timeoutMs);
  }

  async expectPasswordEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.password), timeoutMs, soft);
  }

  async expectPasswordDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.password), timeoutMs, soft);
  }

  async expectPasswordText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.password), expected, timeoutMs, soft);
  }

  async expectPasswordValue(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.password), expected, timeoutMs, soft);
  }

  async expectPasswordFocused(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.password), timeoutMs, soft);
  }

  async scrollPasswordIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.password));
  }

  async clickLoginButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.loginButton));
  }

  async doubleClickLoginButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.loginButton));
  }

  async hoverLoginButton(): Promise<void> {
    await hoverWhenVisible(webLocator(this.page, HomePage.L.loginButton));
  }

  async expectLoginButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.loginButton), timeoutMs, soft);
  }

  async expectLoginButtonHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.loginButton), timeoutMs, soft);
  }

  async waitForLoginButtonVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, HomePage.L.loginButton), timeoutMs);
  }

  async waitForLoginButtonHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, HomePage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.loginButton), timeoutMs, soft);
  }

  async expectLoginButtonDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.loginButton), timeoutMs, soft);
  }

  async expectLoginButtonText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.loginButton), expected, timeoutMs, soft);
  }

  async expectLoginButtonContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.loginButton), substring, timeoutMs, soft);
  }

  async scrollLoginButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.loginButton));
  }

  async performLogin(username: string, password: string): Promise<void> {
    await this.fillUserName(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }


  async expectUserNameContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.userName), substring, timeoutMs);
  }

  async expectUserNameChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.userName), timeoutMs);
  }

  async expectUserNameUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.userName), timeoutMs);
  }

  async expectUserNameCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.userName), count, timeoutMs);
  }

  async expectPasswordContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.password), substring, timeoutMs);
  }

  async expectPasswordChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.password), timeoutMs);
  }

  async expectPasswordUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.password), timeoutMs);
  }

  async expectPasswordCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.password), count, timeoutMs);
  }

  async longPressLoginButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.loginButton));
  }

  async expectLoginButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.loginButton), value, timeoutMs);
  }

  async expectLoginButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.loginButton), count, timeoutMs);
  }

}
