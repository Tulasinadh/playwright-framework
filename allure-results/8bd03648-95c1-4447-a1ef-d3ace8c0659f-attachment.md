# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Error: No product found for search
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
            - button "Products" [ref=e66] [cursor=pointer]:
              - generic [ref=e67]:
                - img [ref=e68]
                - generic [ref=e72]: Products
              - img [ref=e73]
            - generic [ref=e75]:
              - link "Overview" [ref=e76] [cursor=pointer]:
                - /url: /admin/products
              - link "Variant Options" [ref=e77] [cursor=pointer]:
                - /url: /admin/variant
              - link "Add-ons" [ref=e78] [cursor=pointer]:
                - /url: /admin/addOns
              - link "Pricing" [ref=e79] [cursor=pointer]:
                - /url: /admin/pricing
              - link "Postage Pricing" [ref=e80] [cursor=pointer]:
                - /url: /admin/postagePricing
              - link "Categories" [ref=e81] [cursor=pointer]:
                - /url: /admin/categories
              - link "Asset Sources" [ref=e82] [cursor=pointer]:
                - /url: /admin/assetsources
              - link "Attributes" [ref=e83] [cursor=pointer]:
                - /url: /admin/attributes/product
              - link "Product Quick Update" [ref=e84] [cursor=pointer]:
                - /url: /admin/quickupdate
              - link "Global Value List" [ref=e85] [cursor=pointer]:
                - /url: /admin/globalValueList
          - link "Themes" [ref=e87] [cursor=pointer]:
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzYwNjZ9.5i49hazNLTpDxCPRkw0c_D0ACLaBIQN9yLGfljPtLIw&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODMyNjZ9.BLE9qlw0gdtUl3PFTAX0dJ6NSo87hJZ7TgnN2y5OGLgwrnqqrp&action=editor
            - img [ref=e88]
            - generic [ref=e94]: Themes
      - button "Show less" [ref=e96] [cursor=pointer]:
        - img [ref=e97]
    - generic [ref=e100]:
      - banner [ref=e101]:
        - generic [ref=e103]:
          - generic [ref=e104]:
            - generic [ref=e106]:
              - generic:
                - img
              - searchbox "Search paths..." [ref=e107]
            - generic [ref=e109]: ACGen5_LT
          - generic [ref=e110]:
            - generic [ref=e111]: Hi, ACGen5 LoadTest
            - button "Emulate User" [ref=e112] [cursor=pointer]:
              - img [ref=e113]
            - button "Open user menu" [ref=e119] [cursor=pointer]:
              - generic [ref=e120]: Open user menu
              - img [ref=e121]
      - main [ref=e124]:
        - generic [ref=e126]:
          - list [ref=e128]:
            - listitem [ref=e129]:
              - link "Home" [ref=e130] [cursor=pointer]:
                - /url: /admin/home
              - generic [ref=e131]: /
            - listitem [ref=e132]:
              - generic [ref=e133]: Products
          - generic [ref=e134]:
            - heading "Products" [level=1] [ref=e135]
            - generic [ref=e137]:
              - generic [ref=e141]:
                - searchbox "Search Product..." [active] [ref=e142]: Dynamic xmpie_AT
                - img [ref=e143]
              - generic [ref=e146]:
                - button "Filters" [ref=e148] [cursor=pointer]:
                  - img [ref=e149]
                  - generic [ref=e151]: Filters
                - button "Product" [ref=e152] [cursor=pointer]:
                  - img [ref=e153]
                  - generic [ref=e155]: Product
            - generic [ref=e159]: Loading...
            - generic [ref=e160]: No data found
    - button "Open Help Chat" [ref=e162] [cursor=pointer]:
      - img [ref=e163]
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
  38  | 
  39  | const count = await this.xpath.editLink.count();
  40  | 
  41  | if (count === 0) {
> 42  |   throw new Error('No product found for search');
      |         ^ Error: No product found for search
  43  | }
  44  | 
  45  | await this.xpath.editLink.first().click();
  46  | 
  47  |       // Product status
  48  | const statusToggle = this.xpath.productStatus;
  49  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  50  |       console.log('Checkbox selected:', isActive);
  51  | 
  52  |       if (isActive) {
  53  |         console.log('Product is ACTIVE. Turning OFF...');
  54  |         await statusToggle.click();
  55  | 
  56  |         await this.xpath.productAlertOK.click();
  57  |         await this.page.waitForTimeout(5000);
  58  |       }
  59  | 
  60  |       // Update product code
  61  |       const codeBox = this.xpath.ProductCodeTextBox;
  62  |         await codeBox.click();
  63  |       await codeBox.fill(data.productType);
  64  | 
  65  |       // Pricing section
  66  | await this.xpath.collapseAll.click();
  67  | await this.xpath.prodPricing.click();
  68  | 
  69  |       const basePriceBox = this.xpath.BasePriceTextBox;
  70  |       await basePriceBox.click();
  71  |      for (let i = 0; i <= 5; i++) {
  72  |          await this.page.keyboard.press('Backspace');  // your code here
  73  |         }
  74  |     await basePriceBox.fill(String(data.productBasePrice));
  75  | 
  76  |       // Download price
  77  |     const downloadBox = this.xpath.downloadPrice;
  78  |          for (let i = 0; i <= 5; i++) {
  79  |          await this.page.keyboard.press('Backspace');  // your code here
  80  |         }
  81  |     await downloadBox.fill(String(data.downloadPrice));
  82  | 
  83  |       // Advanced section
  84  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  85  | 
  86  | const taxToggle = this.xpath.taxExemptCheckBox;
  87  | 
  88  | // get current state
  89  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  90  | 
  91  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  92  |   if (!isOn) {
  93  |     await taxToggle.click();
  94  |   }
  95  |   console.log('Tax Exempt set to YES');
  96  | } else {
  97  |   if (isOn) {
  98  |     await taxToggle.click();
  99  |   }
  100 |   console.log('Tax Exempt set to NO');
  101 | }
  102 |       // Save product
  103 |     await this.xpath.productInfoSave.click();
  104 |       console.log('Product Info saved');
  105 | 
  106 |       // Turn product back ON
  107 |       await statusToggle.click();
  108 |      await this.xpath.productAlertOK.click();
  109 | 
  110 |       console.log('Product Alert OK clicked');
  111 | 
  112 |       // Navigate home
  113 |      await this.xpath.adminHomeLink.click();
  114 | 
  115 |       console.log('Product setup completed:', data.productType);
  116 | 
  117 |     } catch (error: any) {
  118 |       console.error('Product Setup Failed:', error.message);
  119 |       throw error;
  120 |     }
  121 |   }
  122 | }
```