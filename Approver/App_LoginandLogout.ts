import { Page, expect } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { Xpath } from '../Utilities/Xpath';

export class ApproverLoginandLogout {

  private xpath: Xpath;

  constructor(private page: Page) {
    // Create instance of Xpath with page
    this.xpath = new Xpath(page);
  }

  async LoginApprover() {

    console.log("Approver Login: Starting login process.");

    // Navigate using Property
    await this.page.goto(Property.Adminurl);

    console.log(`Navigated to Admin URL: ${Property.Adminurl}`);

    // Set viewport
    await this.page.setViewportSize({ width: 1920, height: 1080 });

    // Zoom out (optional UI fix)
    await this.page.evaluate(() => {
      document.body.style.zoom = "80%";
    });

    // Username - using instance locator
    await expect(this.xpath.userName).toBeVisible({ timeout: 60000 });
    await this.xpath.userName.fill(Property.ApproverNamel1);

    // Password - using instance locator
    await this.xpath.password.fill(Property.ApproverPwdl1);

    // Login click - using instance locator
    await this.xpath.loginButton.click();

    await this.page.waitForLoadState('networkidle');

    console.log("Approver login successful.");
  }

  async ApproverLogout() {
    //Click on MY account Menu
      await expect(this.xpath.MyAccountMenu).toBeVisible({ timeout: 60000 })
     await this.xpath.MyAccountMenu.click();

       //Click on Logut option
     await expect(this.xpath.Alogout).toBeVisible({ timeout: 60000 })
     await this.xpath.Alogout.click();
     await this.xpath.settingsBack.click();
  }
}
