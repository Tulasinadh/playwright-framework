import { Page } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { ShippingPriceData } from './Admin_types';

export class ShippingPricePage {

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

  async shippingPriceSetting(data: ShippingPriceData) {

    const isZeroShipping =
      ['0', '0.00', '0.000', '0.0000']
        .includes(String(data.orderBaseShipping));

    // =====================================
    // SKIP SHIPPING PRICE SETUP
    // =====================================
    if (isZeroShipping) {

      console.log(
        'Base Shipping Price is 0. Skipping Shipping Price Setup.'
      );

      return;
    }

    try {

      console.log('=========== SHIPPING PRICE SETUP START ===========');

      // =====================================
      // NAVIGATE TO PRICING
      // =====================================
      await this.xpath.pricingIcon.waitFor({
        state: 'visible'
      });

      await this.xpath.pricingIcon.click();

      console.log(
        'Navigating to Pricing Settings For Shipping Price'
      );

      // =====================================
      // SEARCH SHIPPING PRICE CODE
      // =====================================
      await this.xpath.pricingSearchBox.waitFor({
        state: 'visible'
      });

      await this.xpath.pricingSearchBox.fill(
        Property.ShippingPriceCode
      );

      console.log(
        `Entered ShippingPriceCode: ${Property.ShippingPriceCode}`
      );

      await this.xpath.priceDetailsLink.click();

      // =====================================
      // EDIT PRICE
      // =====================================
      await this.xpath.priceEditLink.waitFor({
        state: 'visible'
      });

      await this.xpath.priceEditLink.click();

      const priceField =
        this.xpath.priceEnterTextBox;

      await priceField.waitFor({
        state: 'visible'
      });

      // Clear existing value
      await priceField.click();
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');

      // Move focus if required by application
      await this.xpath.priceMinimumQuantity.click();

      // Enter shipping price
      await priceField.click();

      await priceField.fill(
        String(data.orderBaseShipping)
      );

      console.log(
        `Entered base shipping price: ${data.orderBaseShipping}`
      );

      // =====================================
      // PRICE TYPE
      // =====================================
      const isPerPieceZero =
        ['0', '0.00', '0.000', '0.0000']
          .includes(String(data.shippingPricePerPiece));

      await this.xpath.priceTypeDropDown.click();

      if (isPerPieceZero) {

        await this.page.keyboard.press('ArrowDown');

        console.log(
          'Selected Base Shipping pricing type'
        );

      } else {

        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        console.log(
          'Selected Per Piece Shipping pricing type'
        );
      }

      // =====================================
      // SAVE
      // =====================================
      await this.xpath.priceDetailsSaveButton.click();

      console.log(
        'Shipping price setting completed successfully'
      );

      await this.handlePopupIfPresent();

      await this.xpath.adminHomeLink.click();

      console.log('Returned To Admin Home');

      console.log(
        '=========== SHIPPING PRICE SETUP END ==========='
      );

    } catch (error: any) {

      console.error(
        'Shipping Setup failed:',
        error.message
      );

      throw error;
    }
  }
}