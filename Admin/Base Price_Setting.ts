import { Page, Locator } from '@playwright/test';
import { BasePriceData } from './Admin_types';
import { Xpath } from '../Utilities/Xpath';
import { expect } from '@playwright/test';

export class BasePriceSetup {
 
  constructor(private page: Page, private xpath: any) {}

  async setupBasePrice(data: BasePriceData) {
    try {
      // Navigate to Products Overview
// Navigate to Products Overview
const productsOverview = this.xpath.productsOverview;

if (await productsOverview.isVisible()) {
  await productsOverview.click();
  console.log('Clicked Products Overview');
} else {
  console.log('Products Overview not visible, clicking fallback element');

  const fallback = this.xpath.product; // <-- Products icon locator from your XPath class

  await fallback.click();
  //await this.xpath.product.click();
   console.log('clicked on products label');
  // Click again to ensure we are in the right section

  await expect(productsOverview).toBeVisible({ timeout: 10000 });
  await productsOverview.click();
}
console.log('Navigated to Products Overview');

      // Search product
await this.xpath.productsSearchBox.fill(data.productType);
await this.page.keyboard.press('Enter');

await expect(this.xpath.editLink.first()).toBeVisible({
  timeout: 60000
});

// Optional small stabilization wait
await this.page.waitForTimeout(2000);

await Promise.all([
  this.page.waitForURL(/\/admin\/products\/edit\/\d+/, {
    timeout: 120000
  }),
  this.xpath.editLink.first().click()
]);

console.log("Navigated URL:", this.page.url());

await this.page.waitForLoadState('domcontentloaded');

// Wait for loader to disappear
const loader = this.page.locator('.loading, .spinner, .overlay');

if (await loader.count()) {
  await loader.waitFor({
    state: 'hidden',
    timeout: 120000
  });
}

// Wait for Save button
const saveButton = this.page.getByRole('button', { name: /save/i });
await expect(saveButton).toBeVisible({
  timeout: 120000
});

const statusToggle = this.xpath.productStatus;
await expect(this.xpath.productStatus).toBeVisible();
const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
      console.log('Checkbox selected:', isActive);
/*
      if (isActive) {
        console.log('Product is ACTIVE. Turning OFF...');
        await statusToggle.click();

        await this.xpath.productAlertOK.click();
        await this.page.waitForTimeout(5000);
      }
   */
       if (isActive) {
  console.log('Product is ACTIVE. Turning OFF...');

  // Click toggle
  await statusToggle.click();

  // Wait for popup/button to appear
  await this.xpath.productAlertOK.waitFor({
    state: 'visible',
    timeout: 10000,
  });

  // Confirm action
  await this.xpath.productAlertOK.click();

  await this.page.locator('.fixed.inset-0').waitFor({
  state: 'hidden',
  timeout: 15000
});

  // Wait until product becomes offline/inactive
  await expect(statusToggle).toHaveAttribute('aria-checked', 'false', {
    timeout: 15000,
  });

  console.log('Product is now OFFLINE');
}

      // Pricing section
await this.xpath.collapseAll.click();
await this.xpath.prodPricing.click();

/*
      const basePriceBox = this.xpath.basePriceTextBoxDynamic;
      await basePriceBox.click();
     for (let i = 0; i <= 5; i++) {
         await this.page.keyboard.press('Backspace');  // your code here
        }
    await basePriceBox.fill(String(data.productBasePrice));

      // Download price
    const downloadBox = this.xpath.downloadPrice;
         for (let i = 0; i <= 5; i++) {
         await this.page.keyboard.press('Backspace');  // your code here
        }
    await downloadBox.fill(String(data.downloadPrice));
*/
const basePriceBox = this.xpath.basePriceTextBoxDynamic;

await basePriceBox.click();

await this.page.keyboard.press('Control+Shift+Home');
await this.page.keyboard.press('Backspace');
 console.log('Cleared Existing base price');
await basePriceBox.fill(String(data.productBasePrice));
 console.log('Product base price is updated');
// Small stabilization wait
await this.page.waitForTimeout(1000);


// Handle popup if it appears again
if (await this.xpath.productAlertOK.isVisible().catch(() => false)) {

  await this.xpath.productAlertOK.click();

  await this.page.locator('.fixed.inset-0').waitFor({
    state: 'hidden',
    timeout: 15000
  });
}


// Download price
const downloadBox = this.xpath.downloadPrice;
await expect(downloadBox).toBeVisible({ timeout: 10000 });
await downloadBox.click();
await this.page.keyboard.press('Control+Shift+Home');
await this.page.keyboard.press('Backspace');
 console.log('Cleared Existing download price');
await downloadBox.fill(String(data.downloadPrice));
 console.log('Product download price is updated');
      // Advanced section
      await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();

const taxToggle = this.xpath.taxExemptCheckBox;

// get current state
const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';

if (data.isTaxExempt.toUpperCase() === 'YES') {
  if (!isOn) {
    await taxToggle.click();
  }
  console.log('Tax Exempt set to YES');
} else {
  if (isOn) {
    await taxToggle.click();
  }
  console.log('Tax Exempt set to NO');
}
      // Save product
    await this.xpath.productInfoSave.click();
      console.log('Product Info saved');

      // Turn product back ON
      await statusToggle.click();
     await this.xpath.productAlertOK.click();

      console.log('Product Alert OK clicked');

      // Navigate home
     await this.xpath.adminHomeLink.click();

      console.log('Product setup completed:', data.productType);

    } catch (error: any) {
      console.error('Product Setup Failed:', error.message);
      throw error;
    }
  }
}