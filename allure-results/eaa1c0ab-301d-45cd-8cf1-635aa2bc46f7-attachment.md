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

Locator: locator('#ProductsOverview')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('#ProductsOverview')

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
          - link "Home" [active] [ref=e22] [cursor=pointer]:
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
          - button "Products" [ref=e66] [cursor=pointer]:
            - generic [ref=e67]:
              - img [ref=e68]
              - generic [ref=e72]: Products
            - img [ref=e73]
          - link "Themes" [ref=e76] [cursor=pointer]:
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzI4NDF9.6PJX8vVJPCAnLvjc-0tmitFZKBOcmcVUzjHWMR6MnGw&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODAwNDF9.D3kr92MhsAtyAHGvZgxZ7tW2JkNFQ6yW6yjLBlPmh74zohvmll&action=editor
            - img [ref=e77]
            - generic [ref=e83]: Themes
      - button "Show less" [ref=e85] [cursor=pointer]:
        - img [ref=e86]
    - generic [ref=e89]:
      - banner [ref=e90]:
        - generic [ref=e92]:
          - generic [ref=e93]:
            - generic [ref=e95]:
              - generic:
                - img
              - searchbox "Search paths..." [ref=e96]
            - generic [ref=e98]: ACGen5_LT
          - generic [ref=e99]:
            - generic [ref=e100]: Hi, ACGen5 LoadTest
            - button "Emulate User" [ref=e101] [cursor=pointer]:
              - img [ref=e102]
            - button "Open user menu" [ref=e108] [cursor=pointer]:
              - generic [ref=e109]: Open user menu
              - img [ref=e110]
      - main [ref=e113]:
        - generic [ref=e118]: Loading...
    - button "Open Help Chat" [ref=e120] [cursor=pointer]:
      - img [ref=e121]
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
  13  | const productsOverview = this.page.locator('#ProductsOverview');
  14  | 
  15  | if (await productsOverview.isVisible()) {
  16  |   await productsOverview.click();
  17  |   console.log('Clicked Products Overview');
  18  | } else {
  19  |   console.log('Products Overview not visible, clicking fallback element');
  20  | 
  21  |   //const fallback = this.page.locator("//span[normalize-space()='Products']");
  22  |   const fallback = this.page.locator("//*[name()='svg' and contains(@class,'lucide-package')]");
  23  | 
  24  | //await fallback.waitFor({ state: 'visible' });
  25  | await fallback.click();// replace this
  26  | 
  27  |   // re-check ProductsOverview after fallback action
> 28  |  await expect(productsOverview).toBeVisible({ timeout: 10000 });
      |                                 ^ Error: expect(locator).toBeVisible() failed
  29  |   await productsOverview.click();
  30  | }
  31  |       console.log('Navigated to Products Overview');
  32  | 
  33  |       // Search product
  34  |       await this.page.locator('#ProductsSearchBox').fill(data.productType);
  35  |       await this.page.locator('#EditLink').click();
  36  | 
  37  |       // Product status
  38  |       const statusCheckbox = this.page.locator('#ProductStatus');
  39  |       const isActive = await statusCheckbox.isChecked();
  40  | 
  41  |       console.log('Checkbox selected:', isActive);
  42  | 
  43  |       if (isActive) {
  44  |         console.log('Product is ACTIVE. Turning OFF...');
  45  |         await statusCheckbox.click();
  46  | 
  47  |         await this.page.locator('#ProductAlertOK').click();
  48  |         await this.page.waitForTimeout(5000);
  49  |       }
  50  | 
  51  |       // Update product code
  52  |       const codeBox = this.page.locator('#ProductCodeTextBox');
  53  |       await codeBox.fill(data.productType);
  54  | 
  55  |       // Pricing section
  56  |       await this.page.locator('#CollapseAll').click();
  57  |       await this.page.locator('#ProdPricing').click();
  58  | 
  59  |       const basePriceBox = this.page.locator('#BasePrice');
  60  |       await basePriceBox.click();
  61  |     await basePriceBox.fill(String(data.productBasePrice));
  62  | 
  63  | 
  64  |       // Download price
  65  |       const downloadBox = this.page.locator('#DownloadPrice');
  66  |     await downloadBox.fill(String(data.downloadPrice));
  67  | 
  68  |       // Advanced section
  69  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  70  | 
  71  |       const taxCheckbox = this.page.locator('#TaxExemptCheckBox');
  72  |       const taxSelected = await taxCheckbox.isChecked();
  73  | 
  74  |   const taxToggle = this.page.locator('#TaxExemptCheckBox');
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
  91  |       await this.page.locator('#ProductInfoSave').click();
  92  |       console.log('Product Info saved');
  93  | 
  94  |       // Turn product back ON
  95  |       await statusCheckbox.click();
  96  |       await this.page.locator('#ProductAlertOK').click();
  97  | 
  98  |       console.log('Product Alert OK clicked');
  99  | 
  100 |       // Navigate home
  101 |       await this.page.locator('#AdminHomeLink').click();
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