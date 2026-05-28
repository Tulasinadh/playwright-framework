import { Page } from '@playwright/test';
import { ShippingSettingsData } from '../Admin/Admin_types';

export class ShippingSettingsPage {
  constructor(private page: Page, private xpath: any) {}

  // =========================
  // MAIN METHOD
  // =========================
  async configureShippingSettings(data: ShippingSettingsData) {

    // =========================
    // NAVIGATE
    // =========================
    await this.xpath.shippingSettings.click();
    console.log('🚚 Navigated to Shipping settings');

    // =========================
    // WEIGHT PER PACKAGE
    // =========================
    const weightCheckbox = this.xpath.enableWeightPackage;

    await weightCheckbox.waitFor({ state: 'visible' });

    const isSelected = await weightCheckbox.isChecked();
    const weightValue = data.weightPerPackage?.trim().toLowerCase();

    if (isSelected && weightValue === 'uncheck') {
      await weightCheckbox.click();
      console.log('Weight per Package was checked → now UNCHECKED');
    } else if (!isSelected && weightValue !== 'uncheck') {
      await weightCheckbox.click();
      console.log('Weight per Package was unchecked → now CHECKED');
    } else {
      console.log('No action needed for Weight per Package');
    }

    // =========================
    // WEIGHT TYPE (KGS / LBS)
    // =========================
    if (data.weightType === 'KGS' || data.weightType === 'LBS') {

      // Ensure checkbox enabled
      const isWeightEnabled = await weightCheckbox.isChecked();
      if (!isWeightEnabled) {
        await weightCheckbox.click();
      }

      // ---- LBS → UPS ----
      if (data.weightType === 'LBS') {
        await this.xpath.upsDropdown.click();

        const upsOption = this.xpath.upsNextDaySelectBox;
        await upsOption.waitFor();

        if (await upsOption.isChecked()) {
          await this.xpath.upsShippingSelectBox.click();
        } else {
          await this.xpath.upsShippingSelectBox.click();
        }

        console.log('UPS Shipping configured (LBS)');
      }

      // ---- KGS → USPS ----
      if (data.weightType === 'KGS') {
        await this.xpath.uspsDropdown.click();

        const uspsOption = this.xpath.uspsPrioritySelectBox;
        await uspsOption.waitFor();

        if (await uspsOption.isChecked()) {
          await this.xpath.uspsShippingSelectBox.click();
        } else {
          await this.xpath.uspsShippingSelectBox.click();
        }

        console.log('USPS Shipping configured (KGS)');
      }
    }

    // =========================
    // SHIPPING / HANDLING FEE
    // =========================
    const feeToggle = this.xpath.orderShippingHandlingFee;
    await feeToggle.waitFor();

    const feeValue = data.userOrderShippingHandlingFee;
    const isFeeEnabled = await feeToggle.isChecked();

    if (Number(feeValue) === 0) {

      if (isFeeEnabled) {
        await feeToggle.click();
        console.log('Order Shipping/Handling Fee → DISABLED');
      } else {
        console.log('Order Shipping/Handling Fee already DISABLED');
      }

    } else {

      if (!isFeeEnabled) {
        await feeToggle.click();
        console.log('Order Shipping/Handling Fee → ENABLED');
      }
const feeInput = this.xpath.feeEnterTextBox;

await feeInput.waitFor({ state: 'visible' });

try {
  await feeInput.fill(String(feeValue)); // ✅ first try
} catch {
  // fallback if UI blocks fill
  await feeInput.click();
      for (let i = 0; i < 5; i++) {
    await feeInput.press('Backspace');}
  await feeInput.type(String(feeValue));
}

      console.log(`Shipping/Handling Fee set to: ${feeValue}`);
    }

    // =========================
    // ORDER BASE SHIPPING
    // =========================
    if (data.orderBase) {
      await this.configureOrderBaseShipping(data);
    }

    // =========================
    // SAVE
    // =========================
    await this.xpath.settingsSave.click();
    console.log('✅ Shipping settings saved');

    // wait for save completion
    await this.page.waitForLoadState('networkidle');

await this.xpath.GeneralsettingsBack.click();
console.log('Navigating back...');

// wait for navigation / page load
await this.page.waitForLoadState('domcontentloaded');
console.log('🔙 Back to main settings page');
  }

  // =========================
  // ORDER BASE SHIPPING (HOOK)
  // =========================
  async configureOrderBaseShipping(data: ShippingSettingsData) {
    console.log(
      `Order Base: ${data.orderBase}, Weight: ${data.weightPerPackage}`
    );

    // 👉 Plug your existing logic here if needed
  }
}