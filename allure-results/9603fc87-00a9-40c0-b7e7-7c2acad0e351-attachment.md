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
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//input[@placeholder=\'Code\']') to be visible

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
        - button "Products" [ref=e58] [cursor=pointer]:
          - generic [ref=e59]:
            - img [ref=e60]
            - generic [ref=e64]: Products
          - img [ref=e65]
        - link "Themes" [ref=e68] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzcxNjJ9.Dj7unO8dNkK2iHc8r4CSN6iKmAcGQttbJ81YeVDo-ds&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODQzNjJ9.UwWAzFIVu9lUF6O0Hqvy6r_GE4ma6bdMHHbexWcjMSgzddgvvk&action=editor
          - img [ref=e69]
          - generic [ref=e75]: Themes
    - button "Show less" [ref=e77] [cursor=pointer]:
      - img [ref=e78]
  - generic [ref=e81]:
    - banner [ref=e82]:
      - generic [ref=e84]:
        - generic [ref=e85]:
          - generic [ref=e87]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e88]
          - generic [ref=e90]: ACGen5_LT
        - generic [ref=e91]:
          - generic [ref=e92]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e93] [cursor=pointer]:
            - img [ref=e94]
          - button "Open user menu" [ref=e100] [cursor=pointer]:
            - generic [ref=e101]: Open user menu
            - img [ref=e102]
    - main [ref=e105]:
      - generic [ref=e110]: Loading...
  - button "Open Help Chat" [ref=e112] [cursor=pointer]:
    - img [ref=e113]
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
  39  | 
  40  | /*
  41  | const count = await this.xpath.editLink.count();
  42  | 
  43  | if (count === 0) {
  44  |   throw new Error('No product found for search');
  45  | }
  46  | */
> 47  | await this.xpath.productCodeTextBox.waitFor({ state: 'visible' });
      |                                     ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  48  | const statusToggle = this.xpath.productStatus;
  49  | await expect(this.xpath.productStatus).toBeVisible();
  50  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  51  |       console.log('Checkbox selected:', isActive);
  52  | 
  53  |       if (isActive) {
  54  |         console.log('Product is ACTIVE. Turning OFF...');
  55  |         await statusToggle.click();
  56  | 
  57  |         await this.xpath.productAlertOK.click();
  58  |         await this.page.waitForTimeout(5000);
  59  |       }
  60  | 
  61  |       // Update product code
  62  |       const codeBox = this.xpath.ProductCodeTextBox;
  63  |         await codeBox.click();
  64  |       await codeBox.fill(data.productType);
  65  | 
  66  |       // Pricing section
  67  | await this.xpath.collapseAll.click();
  68  | await this.xpath.prodPricing.click();
  69  | 
  70  |       const basePriceBox = this.xpath.BasePriceTextBox;
  71  |       await basePriceBox.click();
  72  |      for (let i = 0; i <= 5; i++) {
  73  |          await this.page.keyboard.press('Backspace');  // your code here
  74  |         }
  75  |     await basePriceBox.fill(String(data.productBasePrice));
  76  | 
  77  |       // Download price
  78  |     const downloadBox = this.xpath.downloadPrice;
  79  |          for (let i = 0; i <= 5; i++) {
  80  |          await this.page.keyboard.press('Backspace');  // your code here
  81  |         }
  82  |     await downloadBox.fill(String(data.downloadPrice));
  83  | 
  84  |       // Advanced section
  85  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  86  | 
  87  | const taxToggle = this.xpath.taxExemptCheckBox;
  88  | 
  89  | // get current state
  90  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  91  | 
  92  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  93  |   if (!isOn) {
  94  |     await taxToggle.click();
  95  |   }
  96  |   console.log('Tax Exempt set to YES');
  97  | } else {
  98  |   if (isOn) {
  99  |     await taxToggle.click();
  100 |   }
  101 |   console.log('Tax Exempt set to NO');
  102 | }
  103 |       // Save product
  104 |     await this.xpath.productInfoSave.click();
  105 |       console.log('Product Info saved');
  106 | 
  107 |       // Turn product back ON
  108 |       await statusToggle.click();
  109 |      await this.xpath.productAlertOK.click();
  110 | 
  111 |       console.log('Product Alert OK clicked');
  112 | 
  113 |       // Navigate home
  114 |      await this.xpath.adminHomeLink.click();
  115 | 
  116 |       console.log('Product setup completed:', data.productType);
  117 | 
  118 |     } catch (error: any) {
  119 |       console.error('Product Setup Failed:', error.message);
  120 |       throw error;
  121 |     }
  122 |   }
  123 | }
```