import { Page } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { PostageData } from './Admin_types';

export class PostagePage {

  constructor(
    private page: Page,
    private xpath: any
  ) {}

  async handlePopupIfPresent() {
    try {
      if (await this.xpath.productAlertOK?.isVisible()) {
        await this.xpath.productAlertOK.click();
        console.log('Popup handled');
      }
    } catch {
      console.log('No popup present');
    }
  }

  async postageSetting(data:PostageData) {

      if (data.orderType!== 'Mailinglist') {
    console.log(
      `Order Type is ${data.orderType}. Skipping Postage Setup.`
    );
    return;
  }

    try {

      console.log('=========== POSTAGE SETUP START ===========');

      // =====================================
      // NAVIGATE TO POSTAGE
      // =====================================
      await this.xpath.postageIcon.waitFor({ state: 'visible' });
      await this.xpath.postageIcon.click();

      console.log('Navigated to Postage Price Settings');

      // =====================================
      // SEARCH POSTAGE CODE
      // =====================================
      await this.xpath.postageSearch.waitFor({ state: 'visible' });
      await this.xpath.postageSearch.fill(Property.PostagePriceCode);

      console.log(`Entered Postage Price code: ${Property.PostagePriceCode}`);

      await this.page.waitForTimeout(2000);

      await this.xpath.postageEditLink.click();

      await this.page.waitForTimeout(3000);

      // =====================================
      // EDIT POSTAGE PRICE
      // =====================================
      const priceField = this.xpath.postagePrice;
      await priceField.waitFor({ state: 'visible' });

      // Clear field (Playwright way)
      await priceField.click();
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');

      await this.page.waitForTimeout(2000);

      await this.xpath.minimumQuantity.click();

      // Enter new value
      await priceField.click();
      await this.page.waitForTimeout(1000);

      await this.page.keyboard.type(String(data.postage));

      console.log(`Entered Postage Price: ${data.postage}`);

      // =====================================
      // SAVE
      // =====================================
      await this.xpath.postagePriceSave.click();

      console.log('Postage price setting completed successfully');

      await this.handlePopupIfPresent();

      await this.xpath.adminHomeLink.click();

      console.log('Returned to Admin Home');

      console.log('=========== POSTAGE SETUP END ===========');

    } catch (error: any) {

      console.error('Postage Price Setup failed:', error.message);
      throw error;
    }
  }
}