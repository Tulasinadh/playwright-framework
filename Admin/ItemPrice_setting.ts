import { Page, expect, Locator } from '@playwright/test';
import { ItemPriceData } from './Admin_types';
import { TestData } from './Admin_types';
import { Property } from '../Utilities/Property';

export class ProductPricingPage {

  constructor(
    private page: Page,
    private xpath: any
  ) {}

  // =====================================================
  // COMMON UTILITIES
  // =====================================================

  async clearInput(locator: Locator) {
    await locator.click();

    // Select existing value
    await this.page.keyboard.press('Control+Shift+Home');

    // Clear selected value
    await this.page.keyboard.press('Backspace');
  }

  async waitForOverlayToDisappear() {
    const overlay = this.page.locator('.fixed.inset-0');

    if (await overlay.count()) {
      await overlay.waitFor({
        state: 'hidden',
        timeout: 15000
      });
    }
  }

  async handlePopupIfPresent() {
    try {

      if (await this.xpath.productAlertOK.isVisible()) {

        console.log('Popup detected - clicking OK');

        await this.xpath.productAlertOK.click();

        await this.waitForOverlayToDisappear();
      }

    } catch {
      console.log('No popup present');
    }
  }

  // =====================================================
  // MAIN METHOD
  // =====================================================

  async itemPerPrice(data: ItemPriceData) {

    try {

      console.log('================ PRODUCT PRICING START ================');

      // =====================================================
      // NAVIGATION
      // =====================================================

      if (await this.xpath.pricingIcon.isVisible()) {

        await this.xpath.pricingIcon.click();

        console.log('Clicked Pricing Icon');

      } else {

        console.log('Pricing icon not visible - using fallback');

        await this.xpath.product.click();

        await expect(this.xpath.pricingIcon).toBeVisible({
          timeout: 10000
        });

        await this.xpath.pricingIcon.click();
      }

      // =====================================================
      // SEARCH PRODUCT
      // =====================================================

      await this.xpath.pricingSearchBox.waitFor({
        state: 'visible'
      });

      await this.xpath.pricingSearchBox.fill(
        String(Property.ProductPriceCode)
      );

      console.log(
        `Searching Product Code: ${Property.ProductPriceCode}`
      );

      await this.page.keyboard.press('Enter');

      await this.xpath.priceDetailsLink.waitFor({
        state: 'visible',
        timeout: 30000
      });

      await this.xpath.priceDetailsLink.click();
      await this.page.waitForLoadState('networkidle');

await expect(
  this.page.locator('//tbody/tr').first()
).toBeVisible({
  timeout: 60000
});

      console.log('Opened Price Details');

      // =====================================================
      // FIND CORRECT QUANTITY ROW
      // =====================================================

      const inputQty = Number(data.quantity);
await this.page.waitForSelector('//tbody/tr', {
  timeout: 60000
});
      const rows = this.page.locator('//tbody/tr');

      const rowCount = await rows.count();

      console.log(`Total Rows Found: ${rowCount}`);

      for (let i = 0; i < rowCount; i++) {

        const row = rows.nth(i);

        const minQtyText =
          await row.locator('td').nth(0).innerText();

        const maxQtyText =
          await row.locator('td').nth(1).innerText();

        const minQty = Number(minQtyText.trim());

        const maxQty =
          maxQtyText.trim().toLowerCase() === 'up'
            ? 999999
            : Number(maxQtyText.trim());

        console.log(
          `Checking Row ${i + 1}: ${minQty} - ${maxQty}`
        );

        if (
          inputQty >= minQty &&
          inputQty <= maxQty
        ) {

          console.log(
            `Matching Quantity Row Found: ${inputQty}`
          );

          const editButton = row.locator(
            'td:nth-child(7) button:first-child'
          );

    await editButton.waitFor({ state: 'visible' });
    await editButton.scrollIntoViewIfNeeded();
    await editButton.click();
          break;
        }
      }

      // =====================================================
      // WAIT FOR EDIT POPUP / FORM
      // =====================================================

      await this.page.waitForLoadState('networkidle');

      await this.xpath.priceEnterTextBox.waitFor({
        state: 'visible',
        timeout: 60000
      });

      // =====================================================
      // CLEAR EXISTING PRICE
      // =====================================================

      await this.clearInput(
        this.xpath.priceEnterTextBox
      );

      // =====================================================
      // PRICE TYPE HANDLING
      // =====================================================

      const isFlatRate =
        Number(data.productPricePP) === 0;

      if (isFlatRate) {

        console.log('Applying FLAT RATE');

        await this.xpath.priceEnterTextBox.fill(
          data.productPriceFR
        );

        await this.xpath.priceTypeDropDown.click();

        await this.page.keyboard.press('Home');

        await this.page.keyboard.press('Enter');

      } else {

        console.log('Applying ITEM PER PRICE');

       await this.xpath.priceEnterTextBox.fill(
        data.productPricePP.toString()
        );

        await this.xpath.priceTypeDropDown.click();

        await this.page.keyboard.press('Home');

        await this.page.keyboard.press('ArrowDown');

        await this.page.keyboard.press('Enter');
      }

      // =====================================================
      // HANDLE POPUP IF PRESENT
      // =====================================================

      await this.handlePopupIfPresent();

      // =====================================================
      // WEIGHT SECTION
      // =====================================================

      await this.clearInput(
        this.xpath.weightEnterTextBox
      );

      const isNoWeight =
        Number(data.weightDecimalText) === 0 ||
        data.weightType === '--Select--';

      if (isNoWeight) {

        console.log('No Shipping Weight');

        await this.xpath.weightEnterTextBox.fill('0');

      } else {

        console.log(
          `Setting Weight: ${data.weightDecimalText}`
        );

        await this.xpath.weightEnterTextBox.fill(
          data.weightDecimalText.toString()
        );

        const currentType =
          (
            await this.xpath
              .selectShippingDropdown
              .innerText()
          ).trim();

        console.log(
          `Current Shipping Type: ${currentType}`
        );

        await this.xpath.shippingTypeDropdown.click();

        await this.page.keyboard.type(
          data.weightType
        );

        if (data.weightType === currentType) {

          await this.page.keyboard.press('Home');

          await this.page.keyboard.press('ArrowDown');

          await this.page.keyboard.press('Enter');

        } else {

          await this.page.keyboard.press('Home');

          await this.page.keyboard.press('ArrowDown');

          await this.page.keyboard.press('ArrowDown');

          await this.page.keyboard.press('Enter');
        }

        console.log(
          `Shipping Type Applied: ${data.weightType}`
        );
      }

      // =====================================================
      // SAVE
      // =====================================================

      await this.xpath.priceDetailsSaveButton.click();

      console.log('Clicked Save Button');

      await this.handlePopupIfPresent();

      await this.page.waitForLoadState('networkidle');

      console.log('Price Details Saved Successfully');

      // =====================================================
      // RETURN HOME
      // =====================================================

      await this.xpath.adminHomeLink.click();

      await this.page.waitForLoadState('networkidle');

      console.log('Returned To Admin Home');

      console.log('================ PRODUCT PRICING END ================');

    } catch (error: any) {

      console.error(
        'Pricing Setup Failed:',
        error.message
      );

      throw error;
    }
  }
}