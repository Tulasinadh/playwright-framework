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
Error: expect(locator).toBeVisible() failed

Locator: locator('//span[normalize-space()=\'Save\']')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 60000ms
  - waiting for locator('//span[normalize-space()=\'Save\']')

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
            - link "Promotions" [ref=e70] [cursor=pointer]:
              - /url: /admin/promotions
            - link "Add-ons" [ref=e71] [cursor=pointer]:
              - /url: /admin/addOns
            - link "Pricing" [ref=e72] [cursor=pointer]:
              - /url: /admin/pricing
            - link "Postage Pricing" [ref=e73] [cursor=pointer]:
              - /url: /admin/postagePricing
            - link "Categories" [ref=e74] [cursor=pointer]:
              - /url: /admin/categories
            - link "Asset Sources" [ref=e75] [cursor=pointer]:
              - /url: /admin/assetsources
            - link "Attributes" [ref=e76] [cursor=pointer]:
              - /url: /admin/attributes/product
            - link "Product Quick Update" [ref=e77] [cursor=pointer]:
              - /url: /admin/quickupdate
            - link "Global Value List" [ref=e78] [cursor=pointer]:
              - /url: /admin/globalValueList
        - link "Themes" [ref=e80] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2NzIzNDJ9.kSDL0arS-_qopLk40xhvjQN-JmLxIIHqkHnn77kB2B0&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2Nzk1NDJ9.-rMpxoFsXBk1zyXPFPf6QdyCduH1_OVI8nrhOGv028oqytcdnj&action=editor
          - img [ref=e81]
          - generic [ref=e87]: Themes
    - button "Show less" [ref=e89] [cursor=pointer]:
      - img [ref=e90]
  - generic [ref=e93]:
    - banner [ref=e94]:
      - generic [ref=e96]:
        - generic [ref=e97]:
          - generic [ref=e99]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e100]
          - generic [ref=e102]: ACGen5_LT
        - generic [ref=e103]:
          - generic [ref=e104]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e105] [cursor=pointer]:
            - img [ref=e106]
          - button "Open user menu" [ref=e112] [cursor=pointer]:
            - generic [ref=e113]: Open user menu
            - img [ref=e114]
    - main [ref=e117]:
      - generic [ref=e122]: Loading...
  - button "Open Help Chat" [ref=e124] [cursor=pointer]:
    - img [ref=e125]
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
  39  | await this.page.locator('.loading, .spinner, .overlay').waitFor({
  40  |   state: 'hidden',
  41  |   timeout: 100000
  42  | });
> 43  | await expect(this.xpath.productInfoSave).toBeVisible({ timeout: 60000 });
      |                                          ^ Error: expect(locator).toBeVisible() failed
  44  | const statusToggle = this.xpath.productStatus;
  45  | await expect(this.xpath.productStatus).toBeVisible();
  46  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  47  |       console.log('Checkbox selected:', isActive);
  48  | 
  49  |       if (isActive) {
  50  |         console.log('Product is ACTIVE. Turning OFF...');
  51  |         await statusToggle.click();
  52  | 
  53  |         await this.xpath.productAlertOK.click();
  54  |         await this.page.waitForTimeout(5000);
  55  |       }
  56  | 
  57  |       // Update product code
  58  |       const codeBox = this.xpath.ProductCodeTextBox;
  59  |         await codeBox.click();
  60  |       await codeBox.fill(data.productType);
  61  | 
  62  |       // Pricing section
  63  | await this.xpath.collapseAll.click();
  64  | await this.xpath.prodPricing.click();
  65  | 
  66  |       const basePriceBox = this.xpath.BasePriceTextBox;
  67  |       await basePriceBox.click();
  68  |      for (let i = 0; i <= 5; i++) {
  69  |          await this.page.keyboard.press('Backspace');  // your code here
  70  |         }
  71  |     await basePriceBox.fill(String(data.productBasePrice));
  72  | 
  73  |       // Download price
  74  |     const downloadBox = this.xpath.downloadPrice;
  75  |          for (let i = 0; i <= 5; i++) {
  76  |          await this.page.keyboard.press('Backspace');  // your code here
  77  |         }
  78  |     await downloadBox.fill(String(data.downloadPrice));
  79  | 
  80  |       // Advanced section
  81  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  82  | 
  83  | const taxToggle = this.xpath.taxExemptCheckBox;
  84  | 
  85  | // get current state
  86  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  87  | 
  88  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  89  |   if (!isOn) {
  90  |     await taxToggle.click();
  91  |   }
  92  |   console.log('Tax Exempt set to YES');
  93  | } else {
  94  |   if (isOn) {
  95  |     await taxToggle.click();
  96  |   }
  97  |   console.log('Tax Exempt set to NO');
  98  | }
  99  |       // Save product
  100 |     await this.xpath.productInfoSave.click();
  101 |       console.log('Product Info saved');
  102 | 
  103 |       // Turn product back ON
  104 |       await statusToggle.click();
  105 |      await this.xpath.productAlertOK.click();
  106 | 
  107 |       console.log('Product Alert OK clicked');
  108 | 
  109 |       // Navigate home
  110 |      await this.xpath.adminHomeLink.click();
  111 | 
  112 |       console.log('Product setup completed:', data.productType);
  113 | 
  114 |     } catch (error: any) {
  115 |       console.error('Product Setup Failed:', error.message);
  116 |       throw error;
  117 |     }
  118 |   }
  119 | }
```