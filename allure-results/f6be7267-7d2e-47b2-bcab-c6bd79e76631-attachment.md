# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.getAttribute: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//div[@class=\'status-control\']//label//input[@type=\'checkbox\']')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - img "Logo" [ref=e9] [cursor=pointer]
      - button [ref=e10] [cursor=pointer]
    - navigation [ref=e11]:
      - generic [ref=e12]:
        - link "Home" [ref=e14] [cursor=pointer]:
          - /url: /admin
          - img [ref=e15]
          - generic [ref=e18]: Home
        - link "Settings" [ref=e20] [cursor=pointer]:
          - /url: /admin/settings
          - img [ref=e21]
          - generic [ref=e24]: Settings
        - button "Orders" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]:
            - img [ref=e29]
            - generic [ref=e33]: Orders
          - img [ref=e34]
        - button "Users" [ref=e38] [cursor=pointer]:
          - generic [ref=e39]:
            - img [ref=e40]
            - generic [ref=e45]: Users
          - img [ref=e46]
        - button "Analytics" [ref=e50] [cursor=pointer]:
          - generic [ref=e51]:
            - img [ref=e52]
            - generic [ref=e53]: Analytics
          - img [ref=e54]
        - generic [ref=e57]:
          - button "Products" [ref=e58] [cursor=pointer]:
            - generic [ref=e59]:
              - img [ref=e60]
              - generic [ref=e64]: Products
            - img [ref=e65]
          - generic [ref=e67]:
            - link "Overview" [ref=e68] [cursor=pointer]:
              - /url: /admin/products
            - link "Variant Options" [ref=e69] [cursor=pointer]:
              - /url: /admin/variant
            - link "Add-ons" [ref=e70] [cursor=pointer]:
              - /url: /admin/addOns
            - link "Pricing" [ref=e71] [cursor=pointer]:
              - /url: /admin/pricing
            - link "Postage Pricing" [ref=e72] [cursor=pointer]:
              - /url: /admin/postagePricing
            - link "Categories" [ref=e73] [cursor=pointer]:
              - /url: /admin/categories
            - link "Asset Sources" [ref=e74] [cursor=pointer]:
              - /url: /admin/assetsources
            - link "Attributes" [ref=e75] [cursor=pointer]:
              - /url: /admin/attributes/product
            - link "Product Quick Update" [ref=e76] [cursor=pointer]:
              - /url: /admin/quickupdate
            - link "Global Value List" [ref=e77] [cursor=pointer]:
              - /url: /admin/globalValueList
        - link "Themes" [ref=e79] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzY0NjR9.dbEKRRXl0qHGARwG5NKaFT429zgMXi5T2cYnqn1XTfU&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODM2NjR9.FlfsF8qIva4amXVMgDaXMbpHskY97QpZ4NDzbzAxNgIhrtpfyr&action=editor
          - img [ref=e80]
          - generic [ref=e86]: Themes
    - button "Show less" [ref=e88] [cursor=pointer]:
      - img [ref=e89]
  - generic [ref=e92]:
    - banner [ref=e93]:
      - generic [ref=e95]:
        - generic [ref=e96]:
          - generic [ref=e98]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e99]
          - generic [ref=e101]: ACGen5_LT
        - generic [ref=e102]:
          - generic [ref=e103]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e104] [cursor=pointer]:
            - img [ref=e105]
          - button "Open user menu" [ref=e111] [cursor=pointer]:
            - generic [ref=e112]: Open user menu
            - img [ref=e113]
    - main [ref=e116]:
      - generic [ref=e121]: Loading...
  - button "Open Help Chat" [ref=e123] [cursor=pointer]:
    - img [ref=e124]
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { BasePriceData } from './Admin_types';
  3   | import { Xpath } from '../Utilities/Xpath';
  4   | import { expect } from '@playwright/test';
  5   | 
  6   | export class BasePriceSetup {
  7   |  
  8   |   constructor(private page: Page, private xpath: any) {}
  9   | 
  10  |   async setupBasePrice(data: BasePriceData) {
  11  |     try {
  12  |       // Navigate to Products Overview
  13  | // Navigate to Products Overview
  14  | const productsOverview = this.xpath.productsOverview;
  15  | 
  16  | if (await productsOverview.isVisible()) {
  17  |   await productsOverview.click();
  18  |   console.log('Clicked Products Overview');
  19  | } else {
  20  |   console.log('Products Overview not visible, clicking fallback element');
  21  | 
  22  |   const fallback = this.xpath.product; // <-- Products icon locator from your XPath class
  23  | 
  24  |   await fallback.click();
  25  |   //await this.xpath.product.click();
  26  |    console.log('clicked on products label');
  27  |   // Click again to ensure we are in the right section
  28  | 
  29  |   await expect(productsOverview).toBeVisible({ timeout: 10000 });
  30  |   await productsOverview.click();
  31  | }
  32  | console.log('Navigated to Products Overview');
  33  | 
  34  | 
  35  |       // Search product
  36  | await this.xpath.productsSearchBox.fill(data.productType);
  37  | await this.page.keyboard.press('Enter');
  38  | await this.xpath.editLink.first().click();
  39  | /*
  40  | const count = await this.xpath.editLink.count();
  41  | 
  42  | if (count === 0) {
  43  |   throw new Error('No product found for search');
  44  | }
  45  | */
  46  |       // Product status
  47  | const statusToggle = this.xpath.productStatus;
> 48  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
      |                                     ^ Error: locator.getAttribute: Test timeout of 30000ms exceeded.
  49  |       console.log('Checkbox selected:', isActive);
  50  | 
  51  |       if (isActive) {
  52  |         console.log('Product is ACTIVE. Turning OFF...');
  53  |         await statusToggle.click();
  54  | 
  55  |         await this.xpath.productAlertOK.click();
  56  |         await this.page.waitForTimeout(5000);
  57  |       }
  58  | 
  59  |       // Update product code
  60  |       const codeBox = this.xpath.ProductCodeTextBox;
  61  |         await codeBox.click();
  62  |       await codeBox.fill(data.productType);
  63  | 
  64  |       // Pricing section
  65  | await this.xpath.collapseAll.click();
  66  | await this.xpath.prodPricing.click();
  67  | 
  68  |       const basePriceBox = this.xpath.BasePriceTextBox;
  69  |       await basePriceBox.click();
  70  |      for (let i = 0; i <= 5; i++) {
  71  |          await this.page.keyboard.press('Backspace');  // your code here
  72  |         }
  73  |     await basePriceBox.fill(String(data.productBasePrice));
  74  | 
  75  |       // Download price
  76  |     const downloadBox = this.xpath.downloadPrice;
  77  |          for (let i = 0; i <= 5; i++) {
  78  |          await this.page.keyboard.press('Backspace');  // your code here
  79  |         }
  80  |     await downloadBox.fill(String(data.downloadPrice));
  81  | 
  82  |       // Advanced section
  83  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  84  | 
  85  | const taxToggle = this.xpath.taxExemptCheckBox;
  86  | 
  87  | // get current state
  88  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  89  | 
  90  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  91  |   if (!isOn) {
  92  |     await taxToggle.click();
  93  |   }
  94  |   console.log('Tax Exempt set to YES');
  95  | } else {
  96  |   if (isOn) {
  97  |     await taxToggle.click();
  98  |   }
  99  |   console.log('Tax Exempt set to NO');
  100 | }
  101 |       // Save product
  102 |     await this.xpath.productInfoSave.click();
  103 |       console.log('Product Info saved');
  104 | 
  105 |       // Turn product back ON
  106 |       await statusToggle.click();
  107 |      await this.xpath.productAlertOK.click();
  108 | 
  109 |       console.log('Product Alert OK clicked');
  110 | 
  111 |       // Navigate home
  112 |      await this.xpath.adminHomeLink.click();
  113 | 
  114 |       console.log('Product setup completed:', data.productType);
  115 | 
  116 |     } catch (error: any) {
  117 |       console.error('Product Setup Failed:', error.message);
  118 |       throw error;
  119 |     }
  120 |   }
  121 | }
```