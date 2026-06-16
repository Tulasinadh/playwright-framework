import { Page,expect } from '@playwright/test';
import { DiscountData } from './Admin_types';
import { Property } from '../Utilities/Property';
import { } from '../Admin/General_Setting';

export class DiscountPage {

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
async discount(data: DiscountData) {
        if (data.enablePromotionsOrDiscounts!== 'ON') {
        console.log('Promotions disabled. Skipping Discount setup.');
        return;
      }
      else{
        await this.discountsetting(data);
      }
}
  async discountsetting(data: DiscountData) {

    try {

      console.log('=========== DISCOUNT SETUP START ===========');

      // =====================================
      // NAVIGATE TO PROMOTIONS
      // =====================================
      if (await this.xpath.promotionsIconL1.isVisible()) {
        await this.xpath.promotionsIconL1.click();
        console.log('Clicked Promotions Icon');
      } else {
        console.log('Promotions icon not visible - using fallback');
        await this.xpath.product.click();
                await expect(this.xpath.promotionsIconL1).toBeVisible({
                  timeout: 10000
                });
/*
              if (await this.xpath.promotionsIconL1.isVisible()) {
        await this.xpath.promotionsIconL1.click(); 
        console.log('Clicked Promotions Icon');
      }
      else{
        throw new Error('Promotions icon not visible after fallback - check in GeneralSettings  if Promotions is Enabled or Not');
      }

*/
      }
        await this.page.waitForURL('**/admin/promotions');
        await this.page.waitForLoadState('networkidle');
        console.log('Navigated to Promotion section');

      // =====================================
      // SEARCH PROMOTION
      // =====================================

      await this.xpath.promotionsSearch.fill(
        Property.DiscountName
      );

      console.log(
        `Searching Promotion: ${Property.DiscountName}`
      );

      await this.xpath.promotionsEdit.click();

      console.log('Clicked Edit');

      // =====================================
      // DISCOUNT PERCENTAGE TOGGLE
      // =====================================

      await this.xpath
        .promotionDiscountToggle
        .waitFor({
          state: 'visible'
        });

      const toggleState =
        await this.xpath
          .promotionDiscountToggle
          .isChecked();

      console.log(
        `Current Toggle State: ${toggleState}`
      );

      if (
        data.discPer=== 'N' &&
        toggleState
      ) {

        await this.xpath
          .promotionDiscountToggle
          .click();

        console.log(
          'Discount Percentage Toggle OFF'
        );

      } else if (
        data.discPer!== 'N' &&
        !toggleState
      ) {

        await this.xpath
          .promotionDiscountToggle
          .click();

        console.log(
          'Discount Percentage Toggle ON'
        );
      }

      // =====================================
      // ACTIVE TOGGLE
      // =====================================

      const activeStatus =
        await this.xpath
          .promotionDiscountActive
          .isChecked();

const isZeroDiscount =
  ['0', '0.00', '0.000', '0.0000']
    .includes(String(data.discount));

      if (isZeroDiscount) {

        console.log(
          'Discount value is zero'
        );

        if (activeStatus) {

          await this.xpath
            .promotionDiscountActive
            .click();

          console.log(
            'Promotion disabled'
          );
        }

      } else {

        console.log(
          `Entering Discount: ${data.discount}`
        );

        await this.xpath
          .promotionValue
          .fill(data.discount);

        if (!activeStatus) {

          await this.xpath
            .promotionDiscountActive
            .click();

          console.log(
            'Promotion enabled'
          );
        }
      }

      // =====================================
      // SAVE
      // =====================================

      await this.xpath.promotionSave.click();

      console.log(
        'Promotion Saved Successfully'
      );

      await this.handlePopupIfPresent();

      await this.xpath.adminHomeLink.click();

      console.log(
        'Returned To Admin Home'
      );

      console.log(
        '=========== DISCOUNT SETUP END ==========='
      );

     } catch (error: any) {

      console.error(
        'Discount Setup Failed:',
        error.message
      );

      throw error;
    }
  }
 
}