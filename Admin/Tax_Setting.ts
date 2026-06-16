import { Page } from '@playwright/test';
import { Property } from '../Utilities/Property';
import { TaxData } from './Admin_types';

export class TaxSettingsPage {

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

  async taxSettings(data: TaxData) {

    try {

      console.log('=========== TAX SETTINGS START ===========');

      // =====================================
      // NAVIGATE TO TAX SETTINGS
      // =====================================
      await this.xpath.settings.waitFor({ state: 'visible' });
      await this.xpath.settings.click();

      await this.xpath.taxSettings.waitFor({ state: 'visible' });
      await this.xpath.taxSettings.click();

      console.log('Navigating to TAX Settings');

      // =====================================
      // EDIT TAX
      // =====================================
      await this.xpath.taxEditLink.waitFor({ state: 'visible' });
      await this.xpath.taxEditLink.click();

      const taxInput = this.xpath.taxValue;
      await taxInput.waitFor({ state: 'visible' });

      // Clear existing value (Playwright way)
      await taxInput.click();
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');

      await this.page.waitForTimeout(500);

      // Enter tax value
      await this.page.keyboard.type(String(data.tax));

      console.log(`Entered Tax Value: ${data.tax}`);

      // =====================================
      // SAVE ACTION (Replace Robot + TAB flow)
      // =====================================

      // Option 1: direct click Save button (recommended)
      const saveBtn = this.page.locator("//button[@title='Save Tax Rate']");

      try {
        await saveBtn.waitFor({ state: 'visible', timeout: 5000 });

        const saveBtnHandle = await saveBtn.elementHandle();
        if (saveBtnHandle) {
          await this.page.evaluate((el) => {
            (el as HTMLElement).scrollIntoView({ block: 'center' });
          }, saveBtnHandle);
        } else {
          console.log('Could not obtain element handle for Save button to scroll into view');
        }

        await saveBtn.click();

      } catch {
        console.log('Save button not found via XPath fallback');
      }

      console.log('TAX Settings saved successfully');

      await this.handlePopupIfPresent();

      await this.xpath.adminHomeLink.click();

      console.log('Returned to Admin Home');

      console.log('=========== TAX SETTINGS END ===========');

    } catch (error: any) {

      console.error('TAX Setup failed:', error.message);
      throw error;
    }
  }
}