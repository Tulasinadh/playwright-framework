import { Page , expect } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { FulfillmentData } from './Admin_types';

export class FulfillmentPage {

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
  
async processFulfillmentSettings(data: FulfillmentData) {

  const isUserOrderFeeZero =
    ['0', '0.00', '0.000', '0.0000']
      .includes(String(data.userOrderShippingHandlingFee));

  const isFulfillmentFeeZero =
    ['0', '0.00', '0.000', '0.0000']
      .includes(String(data.fullfilmentShippingOrHandlingFee));

  // Equivalent to Java condition
  if (
    isUserOrderFeeZero &&
    !isFulfillmentFeeZero
  ) {

    console.log(
      'User Order Shipping Fee is zero and Fulfillment Fee exists. Adding Fulfillment Details.'
    );

    await this.fullfillmentdetails(data);

  } else {

    console.log(
      'Fulfillment fees not applicable. Removing Fulfillment Details.'
    );

    await this.deleteingFullfillmentDetails();
  }
}
  async fullfillmentdetails(data:FulfillmentData) {

    try {

      console.log('=========== FULFILLMENT SETUP START ===========');

      // =====================================
      // NAVIGATE TO SETTINGS
      // =====================================
      await this.xpath.settings.waitFor({ state: 'visible' });
      await this.xpath.settings.click();
      await this.xpath.fulfillmentLocationsSettings.waitFor({ state: 'visible' });
      await this.xpath.fulfillmentLocationsSettings.click();

      console.log('Navigated to Fulfillment Locations Settings');

      // =====================================
      // OPEN EDIT
      // =====================================
      await this.xpath.fullFillmentEdit.waitFor({ state: 'visible' });
      await this.xpath.fullFillmentEdit.click();
      await this.xpath.collaseALL.click();
      await this.page.waitForSelector("//h3[normalize-space()='Shipping Information']");

      // =====================================
      // SHIPPING / HANDLING FEE
      // =====================================
      await this.xpath.shippingHandlingEdit.waitFor({ state: 'visible' });
      await this.xpath.shippingHandlingEdit.click();
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');
      await this.page.keyboard.type(data.fullfilmentShippingOrHandlingFee.toString());
      console.log(`Entered Shipping/Handling Fee: ${data.fullfilmentShippingOrHandlingFee}`);

      // =====================================
      // SHIPPING MARKUP FEE
      // =====================================
      await this.xpath.shippingMarkupEdit.waitFor({ state: 'visible' });
      await this.xpath.shippingMarkupEdit.click();
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');
      await this.page.keyboard.type(data.fullfilmentShippingMarkupFee.toString());
      console.log(`Entered Shipping Markup Fee: ${data.fullfilmentShippingMarkupFee}`);
      // =====================================
      // DROPDOWN LOGIC
      // =====================================
      const shippingDropdown = this.xpath.shippingDropDown;
      const markupDropdown = this.xpath.markupDropDown;

      // CASE 1: Both Amount
      if (data.fullfilmentShippingOrHandlingFeeTypeAmountPercent === 'N' && data.fullfilmentShippingMarkupFeeAmountPercentTypeAmount === 'N') {

        await shippingDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        await markupDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        console.log('Selected BOTH as AMOUNT');

      }

      // CASE 2: Both Percentage
      else if (data.fullfilmentShippingOrHandlingFeeTypeAmountPercent === 'Y' && data.fullfilmentShippingMarkupFeeAmountPercentTypeAmount === 'Y') {

        await shippingDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        await markupDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        console.log('Selected BOTH as PERCENTAGE');

      }

      // CASE 3: Shipping % + Markup Amount
      else if (data.fullfilmentShippingOrHandlingFeeTypeAmountPercent === 'Y' && data.fullfilmentShippingMarkupFeeAmountPercentTypeAmount === 'N') {
        await shippingDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        await markupDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        console.log('Shipping % and Markup Amount selected');

      }

      // CASE 4: Shipping Amount + Markup %
      else {

        await shippingDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        await markupDropdown.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        console.log('Shipping Amount and Markup % selected');
      }

      // =====================================
      // SAVE
      // =====================================
      await this.xpath.fullfillmentSave.waitFor({ state: 'visible' });
      await this.xpath.fullfillmentSave.click();

      console.log('Fulfillment Settings saved successfully');

      await this.handlePopupIfPresent();

      await this.xpath.adminHomeLink.click();

      console.log('Returned to Admin Home');

      console.log('=========== FULFILLMENT SETUP END ===========');

    } catch (error: any) {

      console.error(
        'Fulfillment settings Setup failed:',
        error.message
      );

      throw error;
    }
  }

  async deleteingFullfillmentDetails() {

    try {

      console.log('=========== DELETE FULFILLMENT DETAILS START ===========');

      // =====================================
      // NAVIGATE TO SETTINGS
      // =====================================
      
     await this.xpath.adminHomeLink.click();
     await this.page.waitForTimeout(2000);
     await this.xpath.settings.waitFor({ state: 'visible' });
      await this.xpath.settings.click();

      await this.xpath.fulfillmentLocationsSettings.waitFor({ state: 'visible' });
      await this.xpath.fulfillmentLocationsSettings.click();
      await this.page.waitForTimeout(2000);

      // =====================================
      // OPEN EDIT
      // =====================================
      await this.xpath.fullFillmentEdit.waitFor({ state: 'visible' });
      await this.xpath.fullFillmentEdit.click();
      await this.xpath.collapseAll.click();

     /* const FulfillEdit = this.page.locator(this.xpath.fulFillmentEdit);
     await expect(FulfillEdit).toBeVisible({ timeout: 2000 });
      await this.xpath.fulFillmentEdit.click();
      await this.page.waitForTimeout(1000);
      await this.xpath.collapseAll.click();
*/
      const ShippingInfo = await this.page.waitForSelector(
        "//h3[normalize-space()='Shipping Information']"
      );
      await ShippingInfo.click();
      // =====================================
      // CLEAR SHIPPING / HANDLING FEE
      // =====================================
      await this.xpath.shippingHandlingEdit.waitFor({ state: 'visible' });
      await this.xpath.shippingHandlingEdit.click();

      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');

      console.log('Cleared Shipping / Handling Fee');

      // =====================================
      // CLEAR SHIPPING MARKUP FEE
      // =====================================
      await this.xpath.shippingMarkupEdit.waitFor({ state: 'visible' });
      await this.xpath.shippingMarkupEdit.click();

      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');

      console.log('Cleared Shipping Markup Fee');

      // =====================================
      // SAVE
      // =====================================
      await this.xpath.fullfillmentSave.waitFor({ state: 'visible' });
      await this.xpath.fullfillmentSave.click();

      console.log('Fulfillment details deleted successfully');

      // =====================================
      // GO TO HOME
      // =====================================
      await this.xpath.adminHomeLink.click();

      console.log('Returned to Admin Home');

      console.log('=========== DELETE FULFILLMENT DETAILS END ===========');

    } catch (error: any) {

      console.error(
        'Delete Fulfillment details failed:',
        error.message
      );

      throw error;
    }
  }
}