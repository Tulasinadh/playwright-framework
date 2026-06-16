import { Page,expect } from '@playwright/test';
import { Xpath } from '../Utilities/Xpath';
import { TestData } from '../Admin/Admin_types';

export class GeneralSettingsPage {
  private xpath: Xpath;

  constructor(private page: Page) {
    this.xpath = new Xpath(page);
  }

  // =========================
  // MAIN ENTRY METHOD
  // =========================
  async applyDecimalValueSetting(data: TestData) {

    await this.navigateToGeneralSettings();
    await this.openAccountingTab();

    await this.configureTax(data.calculateTaxCondition);
    await this.configureDecimals(data);

    await this.setShippingTaxable(data.isShippingTaxable);
    await this.setPromotions(data.enablePromotionsOrDiscounts);

    await this.openOrderManagementrTab();
    await this.setZeroAmountOrder(data.enableZeroAmountOrder);

    await this.saveSettings();
  }

  // =========================
  // NAVIGATION
  // =========================
  async navigateToGeneralSettings() {
    await this.xpath.settings.click();
    await this.xpath.generalSettings.click();
    await this.xpath.collapseAll.click();
  }

  async openAccountingTab() {
    await this.xpath.settingAccounting.click();
    await this.page.click("button:has-text('+ Show Advanced')");
  }

  async openOrderManagementrTab() {
    await this.xpath.settingOrderManagement.click();
    await this.page.click("button:has-text('+ Show Advanced')");
  }

  // =========================
  // TAX CONFIGURATION
  // =========================
  async configureTax(condition?: string) {

    if (!condition) {
      console.warn('⚠️ calculateTaxCondition missing, skipping tax configuration');
      return;
    }

    const [providerRaw, flagRaw] = condition.split('_');
    const provider = providerRaw.replace(/\s+/g, ' ').trim();
    const flag = flagRaw?.trim();

    const isTaxChecked = await this.xpath.taxEnabled.isChecked();

    if (!isTaxChecked) {
      await this.xpath.taxEnabled.click();
      console.log('Tax is Enabled');
    }

    const selectedProvider = (await this.xpath.selectedTaxProvider.innerText())
      .replace(/\s+/g, ' ')
      .trim();

    if (selectedProvider.toLowerCase() !== provider.toLowerCase()) {

      await this.xpath.taxProviderDropDown.click();

      const listText = await this.xpath.taxProviderList.allTextContents();

      for (let i = 0; i < listText.length; i++) {
        if (listText[i].trim().toLowerCase() === provider.toLowerCase()) {

          await this.page.keyboard.press('Home');

          for (let j = 0; j < i; j++) {
            await this.page.keyboard.press('ArrowDown');
          }

          await this.page.keyboard.press('Enter');
          break;
        }
      }

      console.log(`Tax Provider changed to: ${provider}`);
    } else {
      console.log(`Tax Provider already selected: ${provider}`);
    }

    const isCheckedAfter = await this.xpath.taxEnabled.isChecked();

    if (flag === 'ON' && !isCheckedAfter) {
      await this.xpath.taxEnabled.click();
      console.log('Calculate Tax is ON');
    }

    if (flag === 'OFF' && isCheckedAfter) {
      await this.xpath.taxEnabled.click();
      console.log('Calculate Tax is OFF');
    }
  }

  // =========================
  // DECIMAL SETTINGS
  // =========================
  async configureDecimals(data: TestData) {
    await this.setDropdown(this.xpath.currencyDecimalDropdown, data.decimalValue);
    await this.setDropdown(this.xpath.weightDecimalDropdown, data.weightDecimalValue);
    await this.setDropdown(this.xpath.orderAmountDecimal, data.orderAmountValue);
  }

  async setDropdown(locator: any, value: number) {
    await locator.click();
    await this.page.keyboard.press('Home');

    for (let i = 0; i < value - 2; i++) {
      await this.page.keyboard.press('ArrowDown');
    }

    await this.page.keyboard.press('Enter');
  }

  // =========================
  // SHIPPING TAXABLE
  // =========================
  async setShippingTaxable(value: 'YES' | 'NO') {
    const slider = this.xpath.shippingIsTaxable;

    const currentState = await slider.evaluate(el =>
      el.getAttribute('aria-checked') ||
      el.getAttribute('data-state') ||
      el.className
    );

    const isEnabled =
      currentState?.includes('true') ||
      currentState?.includes('active') ||
      currentState?.includes('on') ||
      currentState?.includes('checked');

    const shouldEnable = value === 'YES';

    if (shouldEnable !== isEnabled) {
      await slider.click();
      console.log(shouldEnable ? '🚚 Shipping ENABLED' : '🚫 Shipping DISABLED');
    } else {
      console.log('✅ Shipping already in correct state');
    }
  }

  // =========================
  // PROMOTIONS
  // =========================

  /*
  async setPromotions(value: 'ON' | 'OFF') {
    const toggle = this.xpath.enablePromotionsOrDiscounts;

    const state = await toggle.evaluate(el =>
      el.getAttribute('aria-checked') ||
      el.getAttribute('data-state') ||
      el.className
    );

    const isEnabled =
      state?.includes('true') ||
      state?.includes('checked') ||
      state?.includes('active') ||
      state?.includes('on');

    const shouldEnable = value === 'ON';

    if (shouldEnable !== isEnabled) {
      await toggle.click();
      console.log(shouldEnable ? '🎁 Promotions ENABLED' : '🚫 Promotions DISABLED');
    } else {
      console.log('✅ Promotions already correct');
    }
  }
  */
async setPromotions(value: 'ON' | 'OFF') {
  console.log(`Promotions value from test data: ${value}`);

  const toggle = this.xpath.enablePromotionsOrDiscounts;
  const isEnabled = await toggle.isChecked();

  if (value === 'ON') {
    if (isEnabled) {
      console.log('✅ Promotions already ENABLED');
    } else {
      await toggle.check();
      console.log('🎁 Promotions ENABLED');
    }
  } else {
    if (!isEnabled) {
      console.log('✅ Promotions already DISABLED');
    } else {
      await toggle.uncheck();
      console.log('🚫 Promotions DISABLED');
    }
  }
}
  // =========================
  // ZERO AMOUNT ORDER
  // =========================
  async setZeroAmountOrder(value: 'YES' | 'NO') {
    const toggle = this.xpath.enableZeroAmountOrder;

    const state = await toggle.evaluate(el =>
      el.getAttribute('aria-checked') ||
      el.getAttribute('data-state') ||
      el.className
    );

    const isEnabled =
      state?.includes('true') ||
      state?.includes('checked') ||
      state?.includes('active') ||
      state?.includes('on');

    const shouldEnable = value === 'YES';

    if (shouldEnable !== isEnabled) {
      await toggle.click();
      console.log(shouldEnable ? '💰 Zero Order ENABLED' : '🚫 Zero Order DISABLED');
    } else {
      console.log('✅ Zero Order already correct');
    }
  }

  // =========================
  // SAVE SETTINGS
  // =========================
  async saveSettings() {
await this.xpath.settingsSave.click();
console.log('Saving settings...');
await this.page.waitForTimeout(10000); // waits 5 seconds
// wait for save to complete (toast, spinner, or UI change)
await this.page.waitForLoadState('networkidle');
console.log('✅ General Settings saved successfully');

await this.xpath.GeneralsettingsBack.click();
console.log('Navigating back...');

// wait for navigation / page load
await this.page.waitForLoadState('domcontentloaded');
console.log('🔙 Back to main settings page');
  }
}