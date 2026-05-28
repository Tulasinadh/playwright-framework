# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'isChecked')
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
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzUxNDh9.7nQdCweQ2gstRbghCqpodQd9jWMP3VwU72w48XZfEzA&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODIzNDh9.U979SYB15H8yLtwA7WK3U6vIyGtL-MiY6ihThZcPxyMvgzhkot&action=editor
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
        - generic [ref=e130]: Loading...
    - button "Open Help Chat" [ref=e132] [cursor=pointer]:
      - img [ref=e133]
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
  36  |       await this.xpath.productsSearchBox.fill(data.productType);
  37  | await this.xpath.editLink.click();
  38  | 
  39  |       // Product status
  40  |       const statusCheckbox = this.xpath.ProductStatus;
> 41  |       const isActive = await statusCheckbox.isChecked();
      |                                             ^ TypeError: Cannot read properties of undefined (reading 'isChecked')
  42  | 
  43  |       console.log('Checkbox selected:', isActive);
  44  | 
  45  |       if (isActive) {
  46  |         console.log('Product is ACTIVE. Turning OFF...');
  47  |         await statusCheckbox.click();
  48  | 
  49  |         await this.xpath.productAlertOK.click();
  50  |         await this.page.waitForTimeout(5000);
  51  |       }
  52  | 
  53  |       // Update product code
  54  |       const codeBox = this.xpath.ProductCodeTextBox;
  55  |         await codeBox.click();
  56  |       await codeBox.fill(data.productType);
  57  | 
  58  |       // Pricing section
  59  | await this.xpath.collapseAll.click();
  60  | await this.xpath.prodPricing.click();
  61  | 
  62  |       const basePriceBox = this.xpath.BasePriceTextBox;
  63  |       await basePriceBox.click();
  64  |     await basePriceBox.fill(String(data.productBasePrice));
  65  | 
  66  | 
  67  |       // Download price
  68  |     const downloadBox = this.xpath.downloadPrice;
  69  |     await downloadBox.fill(String(data.downloadPrice));
  70  | 
  71  |       // Advanced section
  72  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  73  | 
  74  | const taxToggle = this.xpath.taxExemptCheckBox;
  75  | 
  76  | // get current state
  77  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  78  | 
  79  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  80  |   if (!isOn) {
  81  |     await taxToggle.click();
  82  |   }
  83  |   console.log('Tax Exempt set to YES');
  84  | } else {
  85  |   if (isOn) {
  86  |     await taxToggle.click();
  87  |   }
  88  |   console.log('Tax Exempt set to NO');
  89  | }
  90  |       // Save product
  91  |     await this.xpath.productInfoSave.click();
  92  |       console.log('Product Info saved');
  93  | 
  94  |       // Turn product back ON
  95  |       await statusCheckbox.click();
  96  |      await this.xpath.productAlertOK.click();
  97  | 
  98  |       console.log('Product Alert OK clicked');
  99  | 
  100 |       // Navigate home
  101 |      await this.xpath.adminHomeLink.click();
  102 | 
  103 |       console.log('Product setup completed:', data.productType);
  104 | 
  105 |     } catch (error: any) {
  106 |       console.error('Product Setup Failed:', error.message);
  107 |       throw error;
  108 |     }
  109 |   }
  110 | }
```