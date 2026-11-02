import { Page, expect } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { AddonData } from './Admin_types';

export class AddonPricingPage {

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

  async addAddonPrice(data:AddonData) {

    try {

      console.log('=========== ADDON PRICE SETUP START ===========');

      // =====================================
      // NAVIGATE TO PRICING
      // =====================================
      await this.xpath.pricingIcon.waitFor({ state: 'visible' });
      await this.xpath.pricingIcon.click();

      console.log('Navigated to Pricing Settings For Add-ons');

      // =====================================
      // SEARCH ADDON PRICE CODE
      // =====================================
      await this.xpath.pricingSearchBox.waitFor({ state: 'visible' });
      await this.xpath.pricingSearchBox.fill(Property.AddonPriceCode);

      console.log(`Entered Addon Price Code: ${Property.AddonPriceCode}`);

      await this.page.waitForTimeout(2000);

      await this.xpath.priceDetailsLink.click();

      console.log('Opened Price Details');

      // =====================================
      // EDIT PRICE
      // =====================================
      await this.xpath.priceEditLink.waitFor({ state: 'visible' });
      await this.xpath.priceEditLink.click();

      const priceInput = this.xpath.priceEnterTextBox;
      await priceInput.waitFor({ state: 'visible' });

      // Clear field (Playwright way)
      await priceInput.click();
      
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');

      // Enter new price
      await priceInput.fill(String(data.addons));

      console.log(`Entered Addon Price: ${data.addons}`);

      // =====================================
      // PRICE TYPE DROPDOWN
      // =====================================
      await expect(this.xpath.priceTypeDropDown).toBeVisible({ timeout: 2000 });
      await this.xpath.priceTypeDropDown.click();

      const isZeroPrice =
        ['0', '0.00', '0.000', '0.0000']
          .includes(String(data.addonPricePerPiece));

      if (isZeroPrice) {

        await this.page.keyboard.press('ArrowDown');

        console.log('Selected ZERO price type option');

      } else {

        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        console.log('Selected NON-ZERO price type option');
      }

      // =====================================
      // SAVE
      // =====================================
      await this.page.waitForTimeout(2000);

      await this.xpath.priceDetailsSaveButton.click();

      console.log('Addon Price Saved Successfully');

      await this.handlePopupIfPresent();

      await this.xpath.adminHomeLink.click();

      console.log('Returned To Admin Home');

      console.log('=========== ADDON PRICE SETUP END ===========');

    } catch (error: any) {

      console.error('Addon Price Setup Failed:', error.message);
      throw error;
    }
  }
}