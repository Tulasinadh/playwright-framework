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

Locator: getByRole('button', { name: /save/i })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 120000ms
  - waiting for getByRole('button', { name: /save/i })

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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2NzMxNjd9.iW07344rj6g_o0knxqnrU3Vx7FyLzY2j9IMjsoHnJ80&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2ODAzNjd9.Fcw2HTlwtPnhosiw0bRbib8E0ONQU_0DSjkYAeMhK04znrpbkg&action=editor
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
  38  | await Promise.all([
  39  |   this.page.waitForURL(/\/admin\/products\/edit\/\d+/, {
  40  |     timeout: 120000
  41  |   }),
  42  |   this.xpath.editLink.first().click()
  43  | ]);
  44  | 
  45  | console.log("Navigated URL:", this.page.url());
  46  | 
  47  | await this.page.waitForLoadState('domcontentloaded');
  48  | 
  49  | // Wait for loader to disappear
  50  | const loader = this.page.locator('.loading, .spinner, .overlay');
  51  | 
  52  | if (await loader.count()) {
  53  |   await loader.waitFor({
  54  |     state: 'hidden',
  55  |     timeout: 120000
  56  |   });
  57  | }
  58  | 
  59  | // Wait for Save button
  60  | const saveButton = this.page.getByRole('button', { name: /save/i });
> 61  | await expect(saveButton).toBeVisible({
      |                          ^ Error: expect(locator).toBeVisible() failed
  62  |   timeout: 120000
  63  | });
  64  | 
  65  | const statusToggle = this.xpath.productStatus;
  66  | await expect(this.xpath.productStatus).toBeVisible();
  67  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  68  |       console.log('Checkbox selected:', isActive);
  69  | 
  70  |       if (isActive) {
  71  |         console.log('Product is ACTIVE. Turning OFF...');
  72  |         await statusToggle.click();
  73  | 
  74  |         await this.xpath.productAlertOK.click();
  75  |         await this.page.waitForTimeout(5000);
  76  |       }
  77  | 
  78  |       // Update product code
  79  |       const codeBox = this.xpath.ProductCodeTextBox;
  80  |         await codeBox.click();
  81  |       await codeBox.fill(data.productType);
  82  | 
  83  |       // Pricing section
  84  | await this.xpath.collapseAll.click();
  85  | await this.xpath.prodPricing.click();
  86  | 
  87  |       const basePriceBox = this.xpath.BasePriceTextBox;
  88  |       await basePriceBox.click();
  89  |      for (let i = 0; i <= 5; i++) {
  90  |          await this.page.keyboard.press('Backspace');  // your code here
  91  |         }
  92  |     await basePriceBox.fill(String(data.productBasePrice));
  93  | 
  94  |       // Download price
  95  |     const downloadBox = this.xpath.downloadPrice;
  96  |          for (let i = 0; i <= 5; i++) {
  97  |          await this.page.keyboard.press('Backspace');  // your code here
  98  |         }
  99  |     await downloadBox.fill(String(data.downloadPrice));
  100 | 
  101 |       // Advanced section
  102 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  103 | 
  104 | const taxToggle = this.xpath.taxExemptCheckBox;
  105 | 
  106 | // get current state
  107 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  108 | 
  109 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  110 |   if (!isOn) {
  111 |     await taxToggle.click();
  112 |   }
  113 |   console.log('Tax Exempt set to YES');
  114 | } else {
  115 |   if (isOn) {
  116 |     await taxToggle.click();
  117 |   }
  118 |   console.log('Tax Exempt set to NO');
  119 | }
  120 |       // Save product
  121 |     await this.xpath.productInfoSave.click();
  122 |       console.log('Product Info saved');
  123 | 
  124 |       // Turn product back ON
  125 |       await statusToggle.click();
  126 |      await this.xpath.productAlertOK.click();
  127 | 
  128 |       console.log('Product Alert OK clicked');
  129 | 
  130 |       // Navigate home
  131 |      await this.xpath.adminHomeLink.click();
  132 | 
  133 |       console.log('Product setup completed:', data.productType);
  134 | 
  135 |     } catch (error: any) {
  136 |       console.error('Product Setup Failed:', error.message);
  137 |       throw error;
  138 |     }
  139 |   }
  140 | }
```