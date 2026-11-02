import { Page, Locator } from '@playwright/test';
import { Xpath } from '../Utilities/Xpath';
import { expect } from '@playwright/test';
import { Property } from '../Utilities/Property';

export class UserloginandLogout{
     private xpath: Xpath;
  constructor(private page: Page) {
    // Create instance of Xpath with page
    this.xpath = new Xpath(page);
  }
 async userLogin(): Promise<void> {
  try {
    // Navigate to URL
    await this.page.goto(Property.Userurl);
    console.log(`Navigated to User URL: ${Property.Userurl}`);

    // Wait for username field
    await this.xpath.username.waitFor();

    // Enter credentials
    await this.xpath.username.click();
    await this.xpath.username.fill(Property.UserNamel1);
     await this.xpath.username.click();
    await this.xpath.pwd.fill(Property.UserPwdl1);

    // Click Login button
    await this.xpath.userLoginButton.click();

    console.log('User login successful');

    // Optional wait if application requires it
    await this.page.waitForTimeout(5000);

  } catch (error) {
    console.error(error);
    throw error;
  }
}
  async logout(): Promise<void> {
    try {
      await this.xpath.orgUnitName.click();

      // Optional wait if menu animation takes time
      await this.page.waitForTimeout(5000);

      await this.xpath.Gen5logout.click();

      console.log('User Logout is Done');

      await this.page.waitForTimeout(2000);
    } catch (error) {
      console.error('Logout failed:', error);

      await this.page.screenshot({
        path: `screenshots/logout-error-${Date.now()}.png`,
        fullPage: true,
      });

      throw error;
    }
  }
}

