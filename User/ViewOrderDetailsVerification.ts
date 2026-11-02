import { Page } from '@playwright/test';
import {
  Gen5ViewOrdersOrderInfo,
  Gen5ViewOrdersProductsinfo,Gen5ViewOrdersShippinginfo
} from '../Admin/Admin_types';

export class ViewOrderDetailsVerification {

  private errorCount = 0;

  constructor(
    private page: Page,
    private xpath: any
  ) {}

  // =================================================
  // COMMON FUNCTION
  // =================================================
  private async verifyPrice(
    locator: string,
    expectedValue: string,
    fieldName: string
  ): Promise<void> {
    try {
      const actualValue =
        (await this.page.locator(locator).textContent())?.trim() ?? '';

      if (actualValue === expectedValue) {
        console.log(`${fieldName} verified successfully`);
      } else {
        this.errorCount++;

        console.error(`${fieldName} verification failed`);
        console.error(`Expected: ${expectedValue}`);
        console.error(`Actual: ${actualValue}`);

        await this.page.screenshot({
          path: `screenshots/${fieldName.replace(/\s+/g, '_')}.png`,
          fullPage: true
        });
      }
    } catch (error) {
      this.errorCount++;

      console.error(`Exception while validating ${fieldName}`);
      console.error(error);

      await this.page.screenshot({
        path: `screenshots/${fieldName.replace(/\s+/g, '_')}_Exception.png`,
        fullPage: true
      });
    }
  }

  // =================================================
  // 1. ORDER INFO VERIFICATION (existing - unchanged)
  // =================================================
  async gen5ViewOrdersOrderInfoVerification(
    data: Gen5ViewOrdersOrderInfo
  ): Promise<void> {

    this.errorCount = 0;

    const isUser = data.store.toLowerCase() === 'user';
    const currency = (data as { currency?: string }).currency ?? '';

    // Sub Total
    await this.verifyPrice(
      isUser ? this.xpath.OrderInfoSubTotal : this.xpath.APOrderInfoSubTotal,
      `${currency}${data.subTotal}`,
      'Subtotal'
    );

    // Addons
    await this.verifyPrice(
      isUser ? this.xpath.OrderInfoAddOnPrice : this.xpath.APOrderInfoAddOnPrice,
      `${currency}${data.addons}`,
      'Addons'
    );

    // Discount
    if (data.enablePromotionsOrDiscounts === 'ON') {

      const expectedDiscount =
        data.discPer === 'N'
          ? `-${currency}${data.discount}`
          : `-${currency}${data.discountCalculationFromSubTotal}`;

      await this.verifyPrice(
        isUser ? this.xpath.OrderInfoDiscount : this.xpath.APOrderInfoDiscount,
        expectedDiscount,
        'Discount'
      );

      // Promotion Discount
      if (
        !['0', '0.0', '0.00', '0.000', '0.0000'].includes(String(data.promotionCoupon)) &&
        !['0', '0.00', '0.000', '0.0000'].includes(String(data.subTotal))
      ) {

        const expectedPromotionDiscount =
          data.promotionDiscPer === 'N'
            ? `-${currency}${data.promotionCoupon}`
            : `-${currency}${data.promotionDiscountAfterSubtractingFromSubtotal}`;

        await this.verifyPrice(
          isUser
            ? this.xpath.OrderInfoPromotionDiscount
            : this.xpath.APOrderInfoPromotionDiscount,
          expectedPromotionDiscount,
          'Promotion Discount'
        );
      }
    }

    // Shipping
    await this.verifyPrice(
      isUser ? this.xpath.OrderInfoShipping : this.xpath.APOrderInfoShipping,
      `${currency}${data.shippingPricePerPiece}`,
      'Shipping'
    );

    // Handling Fee
    await this.verifyPrice(
      isUser
        ? this.xpath.OrderInfoShippingHandling
        : this.xpath.APOrderInfoShippingHandling,
      `${currency}${data.userOrderShippingHandlingFee}`,
      'Handling Fee'
    );

    // Postage
    if (data.orderType === 'Mailinglist') {
      await this.verifyPrice(
        isUser ? this.xpath.OrderInfoPostage : this.xpath.APOrderInfoPostage,
        `${currency}${data.postage}`,
        'Postage'
      );
    }

    // Tax
    const taxLocator =
      data.orderType === 'Mailinglist'
        ? (isUser ? this.xpath.OrderInfoTax : this.xpath.APOrderInfoTax)
        : (isUser ? this.xpath.OrderInfoTaxB1 : this.xpath.APOrderInfoTax);

    await this.verifyPrice(
      taxLocator,
      `${currency}${data.priceAfterCalculatingTax}`,
      'Tax'
    );

    // Total
    const totalLocator =
      data.orderType === 'Mailinglist'
        ? (isUser ? this.xpath.OrderInfoTotal : this.xpath.APOrderInfoTotal)
        : (isUser ? this.xpath.OrderInfoTotalB1 : this.xpath.APOrderInfoTotal);

    await this.verifyPrice(
      totalLocator,
      `${currency}${data.total}`,
      'Total'
    );

    if (this.errorCount > 0) {
      throw new Error(
        `${this.errorCount} verification(s) failed in View Orders Order Info page`
      );
    }

    console.log('All Order Info validations completed successfully');
  }

  // =================================================
  // 2. PRODUCTS VERIFICATION (NEW METHOD ADDED)
  // =================================================
  async gen5ViewOrdersProductsVerification(
    data: Gen5ViewOrdersProductsinfo
  ): Promise<void> {

    this.errorCount = 0;

    const isUser = data.store.toLowerCase() === 'user';
    const currency = (data as any).currency ?? '';

    // -------------------------
    // Delivery Method
    // -------------------------
    if (isUser) {
      const expected =
        data.orderType === 'ShipmentWithList'
          ? 'SHIPMENT WITH LIST'
          : data.orderType === 'Mailinglist'
          ? 'MAILING LIST'
          : data.orderType === 'Download'
          ? 'DOWNLOAD'
          : 'SHIP TO MY ADDRESS';

      const actual = (await this.page.locator(
        this.xpath[`Delivery_${expected.replace(/\s/g, '')}`] || ''
      ).textContent())?.trim() ?? '';

      if (actual !== expected) {
        this.errorCount++;
        console.error(`Delivery Method mismatch`);
        console.error(`Expected: ${expected}`);
        console.error(`Actual: ${actual}`);
      }
    }

    // Subtotal
    const subtotalLocator =
      data.orderType === 'Mailinglist'
        ? this.xpath.ProductSubTotalB2
        : data.orderType === 'ShipmentWithList'
        ? this.xpath.ProductSubTotalB1
        : this.xpath.ProductSubTotal;

    await this.verifyPrice(
      subtotalLocator,
      `${currency}${data.subTotal}`,
      'Subtotal'
    );

    // Addons
    if (data.orderType !== 'Download') {
      const addonLocator =
        data.orderType === 'Mailinglist'
          ? this.xpath.ProductAddOnPriceB2
          : data.orderType === 'ShipmentWithList'
          ? this.xpath.ProductAddOnPriceB1
          : this.xpath.ProductAddOnPrice;

      await this.verifyPrice(
        addonLocator,
        `${currency}${data.addons}`,
        'Addons'
      );
    }

    // Quantity
    const qtyLocator =
      isUser ? this.xpath.ProductQuantity : this.xpath.APProductQuantity;

    const actualQty =
      (await this.page.locator(qtyLocator).textContent())?.trim() ?? '';

    if (Number(actualQty) !== Number(data.quantity)) {
      this.errorCount++;
      console.error(`Quantity mismatch`);
      console.error(`Expected: ${data.quantity}`);
      console.error(`Actual: ${actualQty}`);
    }

    // Item Price
    if (data.orderType !== 'Download') {
      const itemLocator =
        data.orderType === 'Mailinglist'
          ? this.xpath.VoProductItemPriceB2
          : data.orderType === 'ShipmentWithList'
          ? this.xpath.VoProductItemPriceB1
          : this.xpath.VoProductItemPrice;

      await this.verifyPrice(
        itemLocator,
        `${currency}${data.productPricePP}`,
        'Item Price'
      );
    }

    // Postage
    if (data.orderType === 'Mailinglist') {
      await this.verifyPrice(
        this.xpath.VoProductPostagePrice,
        `${currency}${data.postage}`,
        'Postage'
      );
    }

    if (this.errorCount > 0) {
      throw new Error(
        `${this.errorCount} product verification(s) failed`
      );
    }

  }

private async getText(locator: string): Promise<string> {
  const el = this.page.locator(locator);
  await el.waitFor({ state: 'visible' });
  return (await el.textContent())?.trim() ?? '';
}

  // =========================================================
  // SHIPPING TAB VERIFICATION (NEW METHOD CONVERTED FROM JAVA)
  // =========================================================
  async gen5ViewOrdersOrderShippingVerification(
    data: Gen5ViewOrdersOrderInfo
  ): Promise<void> {

    const isUser = data.store.toLowerCase() === 'user';
    const currency = (data as any).currency ?? '';

    // -------------------------
    // Shipping Provider Name
    // -------------------------
    if (isUser) {
      const expectedProvider = 'Custom Shipping';

      const actualProvider = await this.getText(
        this.xpath.ShippingProviderName
      );

      if (actualProvider === expectedProvider) {
        console.log(`Shipping Provider Name is '${expectedProvider}'`);
      } else {
        this.errorCount++;

        console.error('Shipping Provider mismatch');
        console.error(`Expected: ${expectedProvider}`);
        console.error(`Actual: ${actualProvider}`);

        await this.page.screenshot({
          path: `screenshots/Shipping_Provider.png`,
          fullPage: true
        });
      }
    }

    // -------------------------
    // Shipping Price Verification
    // -------------------------
    const shippingLocator =
      isUser ? this.xpath.voshipping : this.xpath.APvoshipping;

    const expectedShippingPrice =
      `${currency}${data.shippingPricePerPiece}`;

    await this.verifyPrice(
      shippingLocator,
      expectedShippingPrice,
      'Shipping Price'
    );

    // -------------------------
    // FINAL ASSERTION
    // -------------------------
    if (this.errorCount > 0) {
      throw new Error(
        `${this.errorCount} shipping verification(s) failed`
      );
    }

    console.log(
      'All Shipping validations completed successfully'
    );
}

  }
