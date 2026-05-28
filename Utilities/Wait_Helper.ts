import { Page, Locator, expect } from '@playwright/test';

export class WaitHelper {

 
  // 1. Wait for element visible

  static async waitForVisible(locator: Locator, timeout = 10000) {
    await locator.waitFor({ state: 'visible', timeout });
  }


  // 2. Wait for element hidden
 
  static async waitForHidden(locator: Locator, timeout = 10000) {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  
  // 3. Wait for element attached to DOM

  static async waitForAttached(locator: Locator, timeout = 10000) {
    await locator.waitFor({ state: 'attached', timeout });
  }

 
  // 4. Wait for element to be clickable
  // (visible + enabled)
  
  static async waitForClickable(locator: Locator, timeout = 10000) {
    await locator.waitFor({ state: 'visible', timeout });
    await expect(locator).toBeEnabled({ timeout });
  }


  // 5. Wait for page load
 
  static async waitForPageLoad(page: Page) {
    await page.waitForLoadState('load');
  }


  // 6. Wait for network idle
 
  static async waitForNetworkIdle(page: Page) {
    await page.waitForLoadState('networkidle');
  }

 
  // 7. Wait for DOM content loaded
 
  static async waitForDomContent(page: Page) {
    await page.waitForLoadState('domcontentloaded');
  }


  // 8. Wait for URL contains text
 
  static async waitForUrl(page: Page, urlPart: string, timeout = 10000) {
    await page.waitForURL(url => url.toString().includes(urlPart), { timeout });
  }


  // 9. Wait for response (API wait)

  static async waitForResponse(page: Page, urlPart: string, timeout = 15000) {
    await page.waitForResponse(response =>
      response.url().includes(urlPart) && response.status() === 200,
      { timeout }
    );
  }



  static async waitForText(locator: Locator, text: string, timeout = 10000) {
    await expect(locator).toHaveText(text, { timeout });
  }


  // 11. Wait for element count

  static async waitForCount(locator: Locator, count: number, timeout = 10000) {
    await expect(locator).toHaveCount(count, { timeout });
  }

  // 12. Generic wait (use only if needed)

  static async wait(ms: number) {
    await new Promise(resolve => setTimeout(resolve, ms));
  }

}