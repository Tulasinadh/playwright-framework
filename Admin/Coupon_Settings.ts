import { Page, expect } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { CouponCodePriceData } from './Admin_types';

export class CouponPage {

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

  async couponCodePrice(data:CouponCodePriceData) {

    try {

      console.log('=========== COUPON SETUP START ===========');

      // =====================================
      // CHECK IF PROMOTIONS ENABLED
      // =====================================
      if (data.enablePromotionsOrDiscounts !== 'ON') {
        console.log('Promotions disabled. Skipping Coupon setup.');
        return;
      }

      // =====================================
      // NAVIGATE TO PROMOTIONS
      // =====================================
      await this.xpath.promotionsIconL1.waitFor({ state: 'visible' });
      await this.xpath.promotionsIconL1.click();

      console.log('Navigated to Promotion section for Coupon.');

      // =====================================
      // SEARCH COUPON
      // =====================================
      await this.xpath.promotionsSearch.waitFor({ state: 'visible' });
      await this.xpath.promotionsSearch.fill(Property.CouponCodeName);

      console.log(`Searched for promotion: ${Property.CouponCodeName}`);

      await this.xpath.promotionsEdit.click();

      console.log('Clicked edit on promotion coupon');

      // =====================================
      // DISCOUNT TOGGLE
      // =====================================
      await this.xpath.promotionDiscountToggle.waitFor({ state: 'visible' });

      const isToggleOn =
        await this.xpath.promotionDiscountToggle.isChecked();

      if (data.promotionDiscPer === 'N' && isToggleOn) {
        await this.xpath.promotionDiscountToggle.click();
        console.log('Discount Percentage Toggle OFF');

      } else if (data.promotionDiscPer !== 'N' && !isToggleOn) {
        await this.xpath.promotionDiscountToggle.click();
        console.log('Discount Percentage Toggle ON');
      }

      // =====================================
      // ACTIVE TOGGLE
      // =====================================
      const activeToggle =
        await this.xpath.promotionDiscountActive.isChecked();

      const isZeroCoupon =
        ['0', '0.00', '0.000', '0.0000']
          .includes(String(data.promotionCoupon));

      if (isZeroCoupon) {

        console.log('Coupon value is ZERO');

        if (activeToggle) {
          await this.xpath.promotionDiscountActive.click();
          console.log('Promotion disabled');
        }

      } else {

        console.log(`Entering Coupon Value: ${data.promotionCoupon}`);

        // Clear field
        await this.xpath.promotionCouponValue.click();
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.press('Backspace');

        // Enter value
        await this.xpath.promotionCouponValue.fill(String(data.promotionCoupon));

        console.log('Coupon value entered');

        // Ensure active
        if (!activeToggle) {
          await this.xpath.promotionDiscountActive.click();
          console.log('Promotion enabled');
        }
      }

      // =====================================
      // SAVE
      // =====================================
      await this.xpath.promotionSave.click();

      console.log('Promotion > Coupon details saved successfully');

      await this.handlePopupIfPresent();

      await this.xpath.adminHomeLink.click();

      console.log('Returned to Admin Home');

      console.log('=========== COUPON SETUP END ===========');

    } catch (error: any) {

      console.error(
        'Coupon Setup Failed:',
        error.message
      );

      throw error;
    }
  }
}