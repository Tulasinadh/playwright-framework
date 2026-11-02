import { Page,expect} from '@playwright/test';
import {
  ViewSummaryPriceInformation,
  ShoppingCartPriceInformation,OrderCheckOutPriceInformation
} from '../Admin/Admin_types';
import { Property } from '../Utilities/Property';

export class ViewOrderDetailsVerification {
  private errorCount = 0;

  constructor(
    private page: Page,
    private xpath: any
  ) {}

  private async getText(locator: string): Promise<string> {
    const el = this.page.locator(locator);
    await el.waitFor({ state: 'visible' });
    return (await el.textContent())?.trim() ?? '';
  }

  private async compare(actual: string, expected: string, field: string) {
    if (actual === expected) {
      console.log(`${field} verified successfully`);
    } else {
      this.errorCount++;

      console.error(`${field} mismatch`);
      console.error(`Expected: ${expected}`);
      console.error(`Actual: ${actual}`);

      await this.page.screenshot({
        path: `screenshots/${field.replace(/\s+/g, '_')}.png`,
        fullPage: true
      });
    }
  }


async viewSummaryPriceInformation(
  data: ViewSummaryPriceInformation
): Promise<void> {
  try {
    this.errorCount = 0;
    const currency = (this as any).currency ?? '';
    await this.page.waitForTimeout(500);

    const {
      quantity,
      productPricePP,
      subTotal,
      addons,
      postage,
      downloadPrice,
      totalPrice,
      discPer,
      discountCalculationFromSubTotal,
      orderType,
      orderBase,
      enablePromotionsOrDiscounts,
      weightType,
      priceAfterApplyingFulfillmentShippingMarkupFee,
      orderAmountValue,
      decimalValue,
      productBasePrice
    } = data;

    // ---------------- Expected Values ----------------
    const expectedItemPrice = currency + productPricePP;
    const expectedSubTotal = currency + subTotal;
    const expectedDownloadPrice = currency + downloadPrice;

    const discountIndicator = discPer;
    const discountAmount = discountCalculationFromSubTotal;

    let expectedDiscount: string | null = null;
    let expectedDiscountPercentage: string | null = null;

    let actualDiscountPercentage: string | null = null;

    // ---------------- Discount Logic ----------------
    if (discountIndicator === 'N') {
      if (discountAmount === 0) {
        expectedDiscount = '-' + currency + discountAmount;
      } else {
        expectedDiscount = '-( ' + currency + discountAmount + ' )';
      }
    } else {
      expectedDiscount = '-' + currency + discountAmount;
      expectedDiscountPercentage = `(${discountIndicator} %)`;

      if (enablePromotionsOrDiscounts === 'ON') {
        if (decimalValue === 0) {
          const locator =
            orderType !== 'Download'
              ? this.xpath.Layout2VSDiscountPercent
              : this.xpath.Layout2VSDiscountPercentB1;

          actualDiscountPercentage =
            (await this.page.locator(locator).textContent())?.trim() ?? '';

          if (expectedDiscountPercentage === actualDiscountPercentage) {
            console.log('Discount percentage matched');
          } else {
            this.errorCount++;
            console.error('Discount percentage mismatch');
          }
        }
      }
    }

    // ---------------- Quantity ----------------
    const qtyLocator =
      orderType === 'Mailinglist'
        ? this.xpath.VSTQuantityB1
        : orderType === 'Download'
        ? this.xpath.VSTQuantityB2
        : this.xpath.VSTQuantity;

    const actualQty = Number(
      (await this.page.locator(qtyLocator).textContent()) ?? 0
    );

    if (actualQty !== Number(quantity)) {
      this.errorCount++;
      console.error('Quantity mismatch');
    }

    // ---------------- Item Price ----------------
    if (orderType !== 'Download') {
      const itemLocator =
        orderType === 'Mailinglist'
          ? this.xpath.VSItemPriceB1
          : this.xpath.VSItemPrice;

      const actualItem =
        (await this.page.locator(itemLocator).textContent())?.trim() ?? '';

      if (actualItem !== expectedItemPrice) {
        this.errorCount++;
        console.error('Item price mismatch');
      }
    }

    // ---------------- SubTotal ----------------
    if (orderType !== 'Download') {
      const subLocator =
        orderType === 'Mailinglist'
          ? this.xpath.VSSubTotalB1
          : this.xpath.VSSubTotal;

      const actualSub =
        (await this.page.locator(subLocator).textContent())?.trim() ?? '';

      if (actualSub !== expectedSubTotal) {
        this.errorCount++;
        console.error('Subtotal mismatch');
      }
    }

    // ---------------- Download Price ----------------
    if (orderType === 'Download') {
      const actualDownload =
        (await this.page.locator(this.xpath.VSDownload).textContent())?.trim() ??
        '';

      if (actualDownload !== expectedDownloadPrice) {
        this.errorCount++;
        console.error('Download price mismatch');
      }
    }

    // ---------------- Discount ----------------
    const discountLocator =
      orderType === 'Mailinglist'
        ? this.xpath.VSDiscountAppliedB1
        : orderType === 'Download'
        ? this.xpath.VSDiscountAppliedB2
        : this.xpath.VSDiscountApplied;

    const actualDiscount =
      (await this.page.locator(discountLocator).textContent())?.trim() ?? '';

    if (enablePromotionsOrDiscounts === 'ON') {
      if (actualDiscount !== expectedDiscount) {
        this.errorCount++;
        console.error('Discount mismatch');
      }
    } else {
      if (actualDiscount !== '') {
        this.errorCount++;
        console.error('Discount should be empty');
      }
    }

    // ---------------- Addons ----------------
    if (orderType !== 'Download') {
      const addonLocator =
        orderType === 'Mailinglist'
          ? this.xpath.VSAddonosB1
          : this.xpath.VSAddonos;

      const actualAddon =
        (await this.page.locator(addonLocator).textContent())?.trim() ?? '';

      if (actualAddon !== currency + addons) {
        this.errorCount++;
        console.error('Addon mismatch');
      }
    }

    // ---------------- Postage ----------------
    if (orderType === 'Mailinglist') {
      const actualPostage =
        (await this.page.locator(this.xpath.VSPostagePrice).textContent())?.trim() ??
        '';

      if (actualPostage !== currency + postage) {
        this.errorCount++;
        console.error('Postage mismatch');
      }
    }

    // ---------------- Total ----------------
    const totalLocator =
      orderType === 'Mailinglist'
        ? this.xpath.VSTotalPriceB1
        : orderType === 'Download'
        ? this.xpath.VSTotalPriceB2
        : this.xpath.VSTotalPrice;

    const actualTotal =
      (await this.page.locator(totalLocator).textContent())?.trim() ?? '';

    if (actualTotal !== currency + totalPrice) {
      this.errorCount++;
      console.error('Total mismatch');
    }

    // ---------------- Final Assertion ----------------
    if (this.errorCount > 0) {
      throw new Error(
        `${this.errorCount} validation(s) failed in View Summary`
      );
    }

    console.log('View Summary validation completed successfully');
  } catch (e) {
    this.errorCount++;
    console.error(e);
    throw e;
  }
}

async shoppingCartPriceInformation(
  data: ShoppingCartPriceInformation
): Promise<void> {
  try {
    this.errorCount = 0;

    const currency = (this as any).currency ?? '';

    const {
      quantity,
      subTotal,
      productPricePP,
      totalPrice,
      orderType
    } = data;

    await this.page.waitForTimeout(500);

    // ---------------- Expected Values ----------------
    const expectedItemPrice =
      orderType === 'StaticInventoryShipTOMultipleLocations'
        ? '-'
        : currency + productPricePP;

    const expectedTotal = currency + totalPrice;

    // ---------------- Quantity ----------------
    const actualQty = Number(
      (await this.page.locator(this.xpath.SCartQuantity).textContent()) ?? 0
    );

    if (actualQty !== Number(quantity)) {
      this.errorCount++;
      console.error('Shopping Cart Quantity mismatch');
    }

    // ---------------- Item Price ----------------
    if (orderType !== 'Download') {
      const actualItem =
        (await this.page.locator(this.xpath.SCartItemPrice).textContent())?.trim() ??
        '';

      if (actualItem !== expectedItemPrice) {
        this.errorCount++;
        console.error('Shopping Cart Item Price mismatch');
      }
    }

    // ---------------- Total ----------------
    const actualTotal =
      (await this.page.locator(this.xpath.SCartTotal).textContent())?.trim() ??
      '';

    if (actualTotal !== expectedTotal) {
      this.errorCount++;
      console.error('Shopping Cart Total mismatch');
    }

    // ---------------- Final Assertion ----------------
    if (this.errorCount > 0) {
      throw new Error(
        `${this.errorCount} Shopping Cart validations failed`
      );
    }

    console.log('Shopping Cart validation completed successfully');
  } catch (e) {
    this.errorCount++;
    console.error(e);
    throw e;
  }
}// =====================================================


  async orderCheckoutPriceInformation(data: OrderCheckOutPriceInformation) {
    try {
      const mouseAdjFunction = async () => {
        // your implementation
      };

      await mouseAdjFunction();

      // TAX override
      let priceAfterTax = data.priceAfterCalculatingTax;

      if (data.isTaxExempt.toLowerCase() === "yes") {
        priceAfterTax = 0.00;
      }

      await this.page.waitForTimeout(5000);

      // Promotion code apply
      const promotionCoupon = Number(data.promotionCoupon);
      if (promotionCoupon !== 0) {
        if (data.enablePromotionsOrDiscounts === "ON") {
          if (!["0", "0.00", "0.000", "0.0000"].includes(String(data.subTotal))) {
            await this.page.fill("#PromotionCodeTextBox", Property.PromotionCode);
            await this.page.click("#PromotionApplyButton");
          }
        }
      }

      const expectedQuantity = Number(data.quantity);

      const actualQuantity = Number(
        await this.page.locator("#OrderCheckoutGridQuantity").innerText()
      );

      expect(actualQuantity).toBe(expectedQuantity);

      const expectedItemPrice =
        data.orderType.includes("MultipleLocations")
          ? "-"
          : `$${data.productPricePP}`;

      const actualItemPrice = await this.page
        .locator("#OrderCheckoutGridItemPrice")
        .innerText();

      expect(actualItemPrice).toBe(expectedItemPrice);

      // SUBTOTAL
      const expectedSubTotal = `$${data.totalPrice}`;

      const actualSubTotal = await this.page
        .locator("#OCSubTotal")
        .innerText();

      expect(actualSubTotal).toBe(expectedSubTotal);

      // PROMOTION
      if (data.enablePromotionsOrDiscounts === "ON") {
        let actualPromo = await this.page
          .locator("#OCPromotionDiscount")
          .innerText();

        if (actualPromo === "-") {
          actualPromo = `$0.00`;
        }

        const expectedPromo =
          data.promotionDiscPer === "N"
            ? `$${data.promotionDiscountAfterSubtractingFromSubtotal}`
            : `$${data.promotionCoupon}`;

        expect(actualPromo).toBe(expectedPromo);
      }

      // SHIPPING
      if (!["Mailinglist", "Download"].includes(data.orderType)) {
        const actualShipping = await this.page
          .locator("#OCTotalShippingPrice")
          .innerText();

        const expectedShipping = `$${data.shippingPricePerPiece}`;

        expect(actualShipping).toBe(expectedShipping);
      }

      // GRAND TOTAL
      const actualTotal = await this.page
        .locator("#OCTotal")
        .innerText();

      const expectedTotal = `$${data.total}`;

      expect(actualTotal).toBe(expectedTotal);
    } catch (error) {
      console.error("Checkout validation failed:", error);
      throw error;
    }
  }
}
