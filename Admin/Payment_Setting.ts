import { Page } from '@playwright/test';
import { PaymentSettingsData } from './Admin_types';

export class PaymentSettingsPage {
  constructor(private page: Page, private xpath: any) {}

  // =========================
  // MAIN ENTRY
  // =========================
  async configureAllSettings(data: PaymentSettingsData) {
    console.log('================ PAYMENT SETTINGS START ================');

    // =========================
    // OPEN PAYMENT SETTINGS
    // =========================
  await this.xpath.paymentSettings.waitFor({ state: 'visible', timeout: 10000 });
await this.xpath.paymentSettings.click();

    console.log('➡️ Navigating to Payment Settings');

    await this.page.waitForTimeout(2000);

    // =========================
    // MULTI PAYMENT SUPPORT
    // =========================
    if (!data.paymentType.includes(',')) {
      console.log(`🔹 Single Payment Type detected: ${data.paymentType}`);

      await this.paymentTypeSelection(
        data.paymentType,
        data.paymentSubOption
      );
    } else {
      const payments = data.paymentType.split(',');
      const subOpts = data.paymentSubOption.split(',');

      console.log(`🔹 Multi Payment Mode detected: ${payments.length} types`);

      for (let i = 0; i < payments.length; i++) {
        console.log(`➡️ Selecting Payment ${i + 1}: ${payments[i]}`);

        await this.paymentTypeSelection(
          payments[i].trim(),
          subOpts[i]?.trim()
        );
      }
    }

    // =========================
    // COST CENTER
    // =========================
    const costCenterToggle = this.xpath.costCenterStatus;
    const isCostEnabled = await costCenterToggle.isChecked();

    console.log(`🔍 Cost Center Current State: ${isCostEnabled}`);

    if (data.costCenter === 'YES' && !isCostEnabled) {
      await costCenterToggle.click();
      await this.page.waitForTimeout(500);

      await this.xpath.displayAllCostCenterYes.click();

      console.log('✅ Cost Center ENABLED');
    }

    if (data.costCenter === 'NO' && isCostEnabled) {
      await costCenterToggle.click();
      console.log('❌ Cost Center DISABLED');
    }

    // =========================
    // SHIPPING ADDRESS SAME AS BILLING
    // =========================
    const shipToggle = this.xpath.shipAddSameAsBill;
    const isShipSelected = await shipToggle.isChecked();

    console.log(
      `🔍 Ship = Bill Current State: ${isShipSelected}`
    );

    if (data.shipAddSameAsBillAdd === 'YES' && !isShipSelected) {
      await shipToggle.click();
      console.log('✅ Shipping Address = Billing ENABLED');
    }

    if (data.shipAddSameAsBillAdd === 'NO' && isShipSelected) {
      await shipToggle.click();
      console.log('❌ Shipping Address = Billing DISABLED');
    }

    // =========================
    // SAVE SETTINGS
    // =========================
    await this.page.waitForTimeout(3000);
await this.page.waitForLoadState('networkidle');
    await this.xpath.settingsSave.click();
    console.log('💾 Saving payment settings...');

   await this.page.waitForLoadState('networkidle');

    await this.xpath.GeneralsettingsBack.click();
    await this.page.waitForLoadState('networkidle');

    console.log('🔙 Back to General Settings page');

    // =========================
    // BACK TO HOME
    // =========================
    await this.xpath.adminHomeLink.click();
    await this.page.waitForLoadState('networkidle');
console.log('🏁 Payment settings completed successfully');
    console.log('================ PAYMENT SETTINGS END ================');
  }

  // =========================
  // PAYMENT TYPE SELECTION
  // =========================
  async paymentTypeSelection(paymentType: string, paymentSubOpt: string) {
    const subOptions = paymentSubOpt?.split('_') || [];

    console.log(`🔧 Configuring Payment Type: ${paymentType}`);

    await this.mouseAdjust();

    // =========================
    // BILLING
    // =========================
    if (paymentType === 'Billing') {
      console.log('➡️ Selecting Billing Payment Method');

      const billing = this.xpath.billingCheckBox;
      const isSelected = await billing.isChecked();

      if (!isSelected) {
        await billing.click();
        await this.page.waitForTimeout(500);

        await this.xpath.billingSubOption.click();
      }

      console.log('✅ Billing Payment Method Active');
    }

    // =========================
    // CO-OP / MONEY ON ACCOUNT
    // =========================
    else if (
      paymentType === 'Co-Op Fund' ||
      paymentType === 'Money on Account'
    ) {
      console.log(`➡️ Selecting ${paymentType}`);

      const coop = this.xpath.coOpFund;
      const isSelected = await coop.isChecked();

      if (!isSelected) {
        await coop.click();
        await this.page.waitForTimeout(500);
      }

      console.log(`✅ ${paymentType} Enabled`);

      if (paymentType === 'Co-Op Fund') {
        if (!(await this.xpath.coopFundSubOption.isChecked())) {
          await this.xpath.coopFundSubOption.click();
          console.log('🔹 Co-Op Sub Option Selected');
        }
      }

      if (paymentType === 'Money on Account') {
        if (!(await this.xpath.moneyOnAccountSQL.isChecked())) {
          await this.xpath.moneyOnAccountSQL.click();
          console.log('🔹 Money on Account SQL Selected');
        }
      }

      // second level
      if (subOptions[0] === 'ExpiryDate') {
        await this.xpath.cfExpiryDate.click();
        console.log('🔹 ExpiryDate selected');
      }

      if (subOptions[0] === 'FIFO') {
        await this.xpath.cfFIFO.click();
        console.log('🔹 FIFO selected');
      }
    }

    // =========================
    // CREDIT CARD
    // =========================
    else if (paymentType === 'Credit Card') {
      console.log('➡️ Selecting Credit Card Payment');

      const cc = this.xpath.creditCardStatus;

      if (!(await cc.isChecked())) {
        await cc.click();
      }

      console.log('✅ Credit Card Enabled');

      if (subOptions[0] === 'AuthNet') {
        await this.xpath.ccAuthNet.click();
        console.log('🔹 Authorize.Net selected');
      }

      if (subOptions[0] === 'BrainTree') {
        await this.xpath.ccBrainTree.click();
        console.log('🔹 BrainTree selected');
      }

      if (subOptions[0] === 'PayPal') {
        await this.xpath.ccPayPal.click();
        console.log('🔹 PayPal selected');
      }

      // second level
      if (subOptions[1] === 'Aonly') {
        await this.xpath.ccAonly.click();
      }

      if (subOptions[1] === 'Acap') {
        await this.xpath.ccAcap.click();
      }

      if (subOptions[1] === 'AChaLat') {
        await this.xpath.ccAChaLat.click();
      }
    }

    // =========================
    // GIFT CARD
    // =========================
    else if (paymentType === 'Gift Card') {
      console.log('➡️ Selecting Gift Card Payment');

      const gift = this.xpath.giftCardStatus;

      if (!(await gift.isChecked())) {
        await gift.click();
        await this.page.waitForTimeout(500);

        await this.xpath.giftCardSQLRadioButton.click();
      }

      console.log('✅ Gift Card Enabled');
    }
  }

  // =========================
  // MOUSE ADJUST
  // =========================
  async mouseAdjust() {
    await this.page.mouse.move(100, 100);
    console.log('🖱️ Mouse adjusted');
  }
}