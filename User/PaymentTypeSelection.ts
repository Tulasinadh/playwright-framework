import { Page, Locator } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { Xpath } from '../Utilities/Xpath';

export class CheckoutPaymentVerification {

  private xpath: Xpath;

  constructor(private page: Page) {
    this.xpath = new Xpath(page);
  }

  // =====================================================
  // COMMON UTILITIES
  // =====================================================

  private async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent())?.trim() || "";
  }

  private async compare(label: string, actual: string, expected: string) {
    if (actual === expected) {
      console.log(`${label}: MATCHED`);
    } else {
      console.error(`${label}: NOT MATCHED`);
      console.error("Actual:", actual);
      console.error("Expected:", expected);

      await this.page.screenshot({
        path: `screenshots/${label.replace(/\s+/g, '_')}.png`,
        fullPage: true
      });

      throw new Error(`${label} mismatch`);
    }
  }

  private vertexTotal(value: string): string {
    return value;
  }

  private ocGrandTotal(
    subtotal: number,
    coupon: string,
    tax: number,
    shipping: string,
    addons: number,
    discountCalc: number,
    orderAmount: number,
    total: number,
    isShippingTaxable: string,
    taxValue: number
  ): number {
    return total;
  }

  private ocUpdatedMarkupGrandTotal(
    subtotal: number,
    coupon: string,
    handlingFee: number,
    tax: number,
    orderAmount: number,
    addons: number,
    discountCalc: number,
    shipping: number,
    total: number
  ): number {
    return total;
  }

  // =====================================================
  // 1. PAYMENT SELECTION METHOD
  // =====================================================

  async selectPaymentTypeInCheckoutPage(
    orderBase: string,
    paymentType: string,
    testStep: string,
    paymentPrice: string,
    paymentSubOpt: string,
    paymentsListBoxCount: boolean,
    s: number,
    paymentLength1: number
  ) {

    await this.page.mouse.move(0, 0);

    try {
      await this.page.waitForTimeout(2000);
      await this.page.waitForTimeout(10000);

      switch (paymentType) {

        case "Billing":
          await this.xpath.BillingPayment.click();

          await this.xpath.PaymentValue.fill("");
          await this.xpath.PaymentValue.type(paymentPrice);

          await this.xpath.PONumber.fill("124");
          await this.xpath.BillingApplyButton.click();
          break;

        case "Co-Op Fund":
          await this.xpath.COOPPayment.click();
          await this.xpath.coopApplyButton.click();
          break;

        case "Credit Card":
          await this.xpath.CreditCardPayment.click();

          await this.xpath.CreditCardNumber.fill("4111111111111111");
          await this.xpath.CreditCardNameOnCard.fill("sat");
          await this.xpath.CreditCardLastName.fill("SelTest");
          await this.xpath.CreditCardCVVNumber.fill("123");

          await this.xpath.creditcardApplyButton.click();
          break;
      }

    } catch (e) {
      console.error("Payment selection failed:", e);

      await this.page.screenshot({
        path: `screenshots/payment_error.png`,
        fullPage: true
      });

      throw e;
    }
  }

  // =====================================================
  // 2. PAYMENT VERIFICATION METHOD
  // =====================================================

  async verifyAppliedAndRemainingPayments(
    total: number,
    decimalValue: number,
    calculateTaxCondition: string,
    orderBase: string,
    weightType: string,
    subtotal: number,
    promotionCoupon: string,
    addons: number,
    discountCalculationFromSubTotal: number,
    orderAmountValue: number,
    userOrderShippingOrHandlingFee: string,
    totalPrice: number,
    isShippingTaxable: string,
    tax: number,
    priceAfterApplyingCoupon: string,
    orderType: string
  ) {

    try {

      let actualAppliedPayment: string;

      if (!["Mailinglist", "Download"].includes(orderType)) {
        actualAppliedPayment = await this.getText(this.xpath.AppliedPayment);
      } else {
        actualAppliedPayment = await this.getText(this.xpath.AppliedPaymentB1);
      }

      const expectedAppliedPayment = `${Property.Currency}${total}`;

      const taxType = calculateTaxCondition.split("_");

      // =====================================================
      // Vertex Logic
      // =====================================================

      if (taxType[0] === "Vertex") {

        let expected = expectedAppliedPayment;

        if (taxType[1] === "ON") {
          expected = this.vertexTotal(expectedAppliedPayment);
        }

        await this.compare("Vertex Payment", actualAppliedPayment, expected);
        return;
      }

      // =====================================================
      // OC Logic
      // =====================================================

 let ocAppliedPayment: number = 0;
let ocMarkupGrandTotal: number = 0;

      const isZeroShipping =
        ["0.00", "0.000", "0.0000"].includes(userOrderShippingOrHandlingFee);

      if (
        orderBase === "Item" &&
        (weightType === "KGS" || weightType === "LBS")
      ) {

        const taxValue = await this.getText(this.xpath.OCTaxAmount);
        const shippingValue = await this.getText(this.xpath.orderCheckoutGridPostage);

        if (isZeroShipping) {
          ocAppliedPayment = this.ocGrandTotal(
            subtotal,
            priceAfterApplyingCoupon,
            parseFloat(taxValue.replace("$", "")),
            shippingValue.replace("$", ""),
            addons,
            discountCalculationFromSubTotal,
            orderAmountValue,
            total,
            isShippingTaxable,
            tax,
          );
        } else {

          const handlingFee = await this.getText(this.xpath.OCHandilingfee);

          ocMarkupGrandTotal = this.ocUpdatedMarkupGrandTotal(
            subtotal,
            promotionCoupon,
            parseFloat(handlingFee.replace("$", "")),
            parseFloat(taxValue.replace("$", "")),
            orderAmountValue,
            addons,
            total,
            discountCalculationFromSubTotal,
            parseFloat(shippingValue.replace("$", ""))
        
          );
        }
      }

      const finalExpected: string = (
        ocAppliedPayment || ocMarkupGrandTotal || expectedAppliedPayment
      ).toString();

      await this.compare(
        "Applied Payment",
        actualAppliedPayment,
        finalExpected
      );

    } catch (e) {
      console.error("Payment verification failed:", e);

      await this.page.screenshot({
        path: `screenshots/payment_verify_error.png`,
        fullPage: true
      });

      throw e;
    }
  }
}