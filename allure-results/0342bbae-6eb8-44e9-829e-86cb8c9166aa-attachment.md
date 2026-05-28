# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//div[@class=\'status-control\']//label//input[@type=\'checkbox\']')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzY2NjN9.MWBXgQYiIpm8Vjtcr24VRSf58mJ6IlbhgdaY_DJXiI4&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODM4NjN9.YByTwVDsqvnjqyXoJwmJ0qQBgrJXtRS3XPv1PHn_N7Uwtxzywp&action=editor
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
  39  | 
  40  | /*
  41  | const count = await this.xpath.editLink.count();
  42  | 
  43  | if (count === 0) {
  44  |   throw new Error('No product found for search');
  45  | }
  46  | */
  47  |       // Product status
  48  | const statusToggle = this.xpath.productStatus;
> 49  |  await expect(statusToggle).toBeVisible({ timeout: 10000 });
      |                             ^ Error: expect(locator).toBeVisible() failed
  50  |  await this.page.waitForLoadState('networkidle');
  51  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  52  |       console.log('Checkbox selected:', isActive);
  53  | 
  54  |       if (isActive) {
  55  |         console.log('Product is ACTIVE. Turning OFF...');
  56  |         await statusToggle.click();
  57  | 
  58  |         await this.xpath.productAlertOK.click();
  59  |         await this.page.waitForTimeout(5000);
  60  |       }
  61  | 
  62  |       // Update product code
  63  |       const codeBox = this.xpath.ProductCodeTextBox;
  64  |         await codeBox.click();
  65  |       await codeBox.fill(data.productType);
  66  | 
  67  |       // Pricing section
  68  | await this.xpath.collapseAll.click();
  69  | await this.xpath.prodPricing.click();
  70  | 
  71  |       const basePriceBox = this.xpath.BasePriceTextBox;
  72  |       await basePriceBox.click();
  73  |      for (let i = 0; i <= 5; i++) {
  74  |          await this.page.keyboard.press('Backspace');  // your code here
  75  |         }
  76  |     await basePriceBox.fill(String(data.productBasePrice));
  77  | 
  78  |       // Download price
  79  |     const downloadBox = this.xpath.downloadPrice;
  80  |          for (let i = 0; i <= 5; i++) {
  81  |          await this.page.keyboard.press('Backspace');  // your code here
  82  |         }
  83  |     await downloadBox.fill(String(data.downloadPrice));
  84  | 
  85  |       // Advanced section
  86  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  87  | 
  88  | const taxToggle = this.xpath.taxExemptCheckBox;
  89  | 
  90  | // get current state
  91  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  92  | 
  93  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  94  |   if (!isOn) {
  95  |     await taxToggle.click();
  96  |   }
  97  |   console.log('Tax Exempt set to YES');
  98  | } else {
  99  |   if (isOn) {
  100 |     await taxToggle.click();
  101 |   }
  102 |   console.log('Tax Exempt set to NO');
  103 | }
  104 |       // Save product
  105 |     await this.xpath.productInfoSave.click();
  106 |       console.log('Product Info saved');
  107 | 
  108 |       // Turn product back ON
  109 |       await statusToggle.click();
  110 |      await this.xpath.productAlertOK.click();
  111 | 
  112 |       console.log('Product Alert OK clicked');
  113 | 
  114 |       // Navigate home
  115 |      await this.xpath.adminHomeLink.click();
  116 | 
  117 |       console.log('Product setup completed:', data.productType);
  118 | 
  119 |     } catch (error: any) {
  120 |       console.error('Product Setup Failed:', error.message);
  121 |       throw error;
  122 |     }
  123 |   }
  124 | }
```