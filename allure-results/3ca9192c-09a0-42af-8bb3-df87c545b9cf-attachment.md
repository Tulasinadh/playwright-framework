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
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - paragraph [ref=e6]: Payment Config Settings Saved Successfully.
    - button [ref=e7] [cursor=pointer]:
      - img [ref=e8]
  - generic [ref=e11]:
    - generic [ref=e13]:
      - generic [ref=e14]:
        - img "Logo" [ref=e17] [cursor=pointer]
        - button [ref=e18] [cursor=pointer]
      - navigation [ref=e19]:
        - generic [ref=e20]:
          - link "Home" [ref=e22] [cursor=pointer]:
            - /url: /admin
            - img [ref=e23]
            - generic [ref=e26]: Home
          - link "Settings" [ref=e28] [cursor=pointer]:
            - /url: /admin/settings
            - img [ref=e29]
            - generic [ref=e32]: Settings
          - button "Orders" [ref=e35] [cursor=pointer]:
            - generic [ref=e36]:
              - img [ref=e37]
              - generic [ref=e41]: Orders
            - img [ref=e42]
          - button "Users" [ref=e46] [cursor=pointer]:
            - generic [ref=e47]:
              - img [ref=e48]
              - generic [ref=e53]: Users
            - img [ref=e54]
          - button "Analytics" [ref=e58] [cursor=pointer]:
            - generic [ref=e59]:
              - img [ref=e60]
              - generic [ref=e61]: Analytics
            - img [ref=e62]
          - generic [ref=e65]:
            - button "Products" [active] [ref=e66] [cursor=pointer]:
              - generic [ref=e67]:
                - img [ref=e68]
                - generic [ref=e72]: Products
              - img [ref=e73]
            - generic [ref=e75]:
              - link "Overview" [ref=e76] [cursor=pointer]:
                - /url: /admin/products
              - link "Variant Options" [ref=e77] [cursor=pointer]:
                - /url: /admin/variant
              - link "Promotions" [ref=e78] [cursor=pointer]:
                - /url: /admin/promotions
              - link "Add-ons" [ref=e79] [cursor=pointer]:
                - /url: /admin/addOns
              - link "Pricing" [ref=e80] [cursor=pointer]:
                - /url: /admin/pricing
              - link "Postage Pricing" [ref=e81] [cursor=pointer]:
                - /url: /admin/postagePricing
              - link "Categories" [ref=e82] [cursor=pointer]:
                - /url: /admin/categories
              - link "Asset Sources" [ref=e83] [cursor=pointer]:
                - /url: /admin/assetsources
              - link "Attributes" [ref=e84] [cursor=pointer]:
                - /url: /admin/attributes/product
              - link "Product Quick Update" [ref=e85] [cursor=pointer]:
                - /url: /admin/quickupdate
              - link "Global Value List" [ref=e86] [cursor=pointer]:
                - /url: /admin/globalValueList
          - link "Themes" [ref=e88] [cursor=pointer]:
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2NzEwOTB9.kc8jX49taAoQyjZXLXOUHI3ijYcrWJPfEMsC5iU_ocw&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2NzgyOTB9.0DAmDT8WILAB8FtWrSHhyRhqvu0n_69SbP-TQ3kk9KQumrslwl&action=editor
            - img [ref=e89]
            - generic [ref=e95]: Themes
      - button "Show less" [ref=e97] [cursor=pointer]:
        - img [ref=e98]
    - generic [ref=e101]:
      - banner [ref=e102]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - generic [ref=e107]:
              - generic:
                - img
              - searchbox "Search paths..." [ref=e108]
            - generic [ref=e110]: ACGen5_LT
          - generic [ref=e111]:
            - generic [ref=e112]: Hi, ACGen5 LoadTest
            - button "Emulate User" [ref=e113] [cursor=pointer]:
              - img [ref=e114]
            - button "Open user menu" [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: Open user menu
              - img [ref=e122]
      - main [ref=e125]:
        - generic [ref=e127]:
          - list [ref=e129]:
            - listitem [ref=e130]:
              - generic [ref=e131]: Home
          - heading "Dashboard" [level=1] [ref=e133]
          - generic [ref=e134]:
            - generic "view Users" [ref=e135] [cursor=pointer]:
              - generic [ref=e136]:
                - generic [ref=e137]:
                  - paragraph [ref=e138]: Total Users
                  - paragraph [ref=e139]: "58"
                - img [ref=e140]
            - generic "View Products" [ref=e145] [cursor=pointer]:
              - generic [ref=e146]:
                - generic [ref=e147]:
                  - paragraph [ref=e148]: Products
                  - paragraph [ref=e149]: "16"
                - img [ref=e150]
            - generic "View Today's Orders" [ref=e154] [cursor=pointer]:
              - generic [ref=e155]:
                - generic [ref=e156]:
                  - paragraph [ref=e157]: Orders (Today)
                  - paragraph [ref=e158]: "0"
                - img [ref=e159]
    - button "Open Help Chat" [ref=e164] [cursor=pointer]:
      - img [ref=e165]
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
  47  | // wait for overlay/spinner to disappear
> 48  | await this.page.waitForTimeout(100000);
      |                 ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  49  | await this.page.locator('.loading, .spinner, .overlay').waitFor({
  50  |   state: 'hidden',
  51  |   timeout: 100000
  52  | });
  53  | await expect(this.xpath.productInfoSave).toBeVisible({ timeout: 60000 });
  54  | const statusToggle = this.xpath.productStatus;
  55  | await expect(this.xpath.productStatus).toBeVisible();
  56  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  57  |       console.log('Checkbox selected:', isActive);
  58  | 
  59  |       if (isActive) {
  60  |         console.log('Product is ACTIVE. Turning OFF...');
  61  |         await statusToggle.click();
  62  | 
  63  |         await this.xpath.productAlertOK.click();
  64  |         await this.page.waitForTimeout(5000);
  65  |       }
  66  | 
  67  |       // Update product code
  68  |       const codeBox = this.xpath.ProductCodeTextBox;
  69  |         await codeBox.click();
  70  |       await codeBox.fill(data.productType);
  71  | 
  72  |       // Pricing section
  73  | await this.xpath.collapseAll.click();
  74  | await this.xpath.prodPricing.click();
  75  | 
  76  |       const basePriceBox = this.xpath.BasePriceTextBox;
  77  |       await basePriceBox.click();
  78  |      for (let i = 0; i <= 5; i++) {
  79  |          await this.page.keyboard.press('Backspace');  // your code here
  80  |         }
  81  |     await basePriceBox.fill(String(data.productBasePrice));
  82  | 
  83  |       // Download price
  84  |     const downloadBox = this.xpath.downloadPrice;
  85  |          for (let i = 0; i <= 5; i++) {
  86  |          await this.page.keyboard.press('Backspace');  // your code here
  87  |         }
  88  |     await downloadBox.fill(String(data.downloadPrice));
  89  | 
  90  |       // Advanced section
  91  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  92  | 
  93  | const taxToggle = this.xpath.taxExemptCheckBox;
  94  | 
  95  | // get current state
  96  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  97  | 
  98  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  99  |   if (!isOn) {
  100 |     await taxToggle.click();
  101 |   }
  102 |   console.log('Tax Exempt set to YES');
  103 | } else {
  104 |   if (isOn) {
  105 |     await taxToggle.click();
  106 |   }
  107 |   console.log('Tax Exempt set to NO');
  108 | }
  109 |       // Save product
  110 |     await this.xpath.productInfoSave.click();
  111 |       console.log('Product Info saved');
  112 | 
  113 |       // Turn product back ON
  114 |       await statusToggle.click();
  115 |      await this.xpath.productAlertOK.click();
  116 | 
  117 |       console.log('Product Alert OK clicked');
  118 | 
  119 |       // Navigate home
  120 |      await this.xpath.adminHomeLink.click();
  121 | 
  122 |       console.log('Product setup completed:', data.productType);
  123 | 
  124 |     } catch (error: any) {
  125 |       console.error('Product Setup Failed:', error.message);
  126 |       throw error;
  127 |     }
  128 |   }
  129 | }
```