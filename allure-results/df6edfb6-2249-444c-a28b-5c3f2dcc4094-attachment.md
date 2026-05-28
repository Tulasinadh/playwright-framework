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
  - waiting for locator('#ProductsOverview') to be visible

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
          - button "Products" [active] [ref=e58] [cursor=pointer]:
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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzIxNzF9.84qXk6yJSAzgssyG8spVDCWMYzCNOKQdPlllQxDRdOY&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzkzNzF9.uCxxrxjONTjmh9eJJ7DfUnf5zx_xAND4CukHi33BM4Urqmueas&action=editor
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
      - generic [ref=e118]:
        - list [ref=e120]:
          - listitem [ref=e121]:
            - generic [ref=e122]: Home
        - heading "Dashboard" [level=1] [ref=e124]
        - generic [ref=e125]:
          - generic "view Users" [ref=e126] [cursor=pointer]:
            - generic [ref=e127]:
              - generic [ref=e128]:
                - paragraph [ref=e129]: Total Users
                - paragraph [ref=e130]: "58"
              - img [ref=e131]
          - generic "View Products" [ref=e136] [cursor=pointer]:
            - generic [ref=e137]:
              - generic [ref=e138]:
                - paragraph [ref=e139]: Products
                - paragraph [ref=e140]: "16"
              - img [ref=e141]
          - generic "View Today's Orders" [ref=e145] [cursor=pointer]:
            - generic [ref=e146]:
              - generic [ref=e147]:
                - paragraph [ref=e148]: Orders (Today)
                - paragraph [ref=e149]: "0"
              - img [ref=e150]
  - button "Open Help Chat" [ref=e155] [cursor=pointer]:
    - img [ref=e156]
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { BasePriceData } from './Admin_types';
  3   | import { Xpath } from '../Utilities/Xpath';
  4   | 
  5   | export class BasePriceSetup {
  6   |  
  7   |   constructor(private page: Page, private xpath: any) {}
  8   | 
  9   |   async setupBasePrice(data: BasePriceData) {
  10  |     try {
  11  |       // Navigate to Products Overview
  12  | const productsOverview = this.page.locator('#ProductsOverview');
  13  | 
  14  | if (await productsOverview.isVisible()) {
  15  |   await productsOverview.click();
  16  |   console.log('Clicked Products Overview');
  17  | } else {
  18  |   console.log('Products Overview not visible, clicking fallback element');
  19  | 
  20  |   const fallback = this.page.locator("//span[normalize-space()='Products']");
  21  | 
  22  | //await fallback.waitFor({ state: 'visible' });
  23  | await fallback.click();// replace this
  24  | 
  25  |   // re-check ProductsOverview after fallback action
> 26  |   await productsOverview.waitFor({ state: 'visible', timeout: 10000 });
      |                          ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  27  |   await productsOverview.click();
  28  | }
  29  |       console.log('Navigated to Products Overview');
  30  | 
  31  |       // Search product
  32  |       await this.page.locator('#ProductsSearchBox').fill(data.productType);
  33  |       await this.page.locator('#EditLink').click();
  34  | 
  35  |       // Product status
  36  |       const statusCheckbox = this.page.locator('#ProductStatus');
  37  |       const isActive = await statusCheckbox.isChecked();
  38  | 
  39  |       console.log('Checkbox selected:', isActive);
  40  | 
  41  |       if (isActive) {
  42  |         console.log('Product is ACTIVE. Turning OFF...');
  43  |         await statusCheckbox.click();
  44  | 
  45  |         await this.page.locator('#ProductAlertOK').click();
  46  |         await this.page.waitForTimeout(5000);
  47  |       }
  48  | 
  49  |       // Update product code
  50  |       const codeBox = this.page.locator('#ProductCodeTextBox');
  51  |       await codeBox.fill(data.productType);
  52  | 
  53  |       // Pricing section
  54  |       await this.page.locator('#CollapseAll').click();
  55  |       await this.page.locator('#ProdPricing').click();
  56  | 
  57  |       const basePriceBox = this.page.locator('#BasePrice');
  58  |       await basePriceBox.click();
  59  |     await basePriceBox.fill(String(data.productBasePrice));
  60  | 
  61  | 
  62  |       // Download price
  63  |       const downloadBox = this.page.locator('#DownloadPrice');
  64  |     await downloadBox.fill(String(data.downloadPrice));
  65  | 
  66  |       // Advanced section
  67  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  68  | 
  69  |       const taxCheckbox = this.page.locator('#TaxExemptCheckBox');
  70  |       const taxSelected = await taxCheckbox.isChecked();
  71  | 
  72  |   const taxToggle = this.page.locator('#TaxExemptCheckBox');
  73  | 
  74  | // get current state
  75  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  76  | 
  77  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  78  |   if (!isOn) {
  79  |     await taxToggle.click();
  80  |   }
  81  |   console.log('Tax Exempt set to YES');
  82  | } else {
  83  |   if (isOn) {
  84  |     await taxToggle.click();
  85  |   }
  86  |   console.log('Tax Exempt set to NO');
  87  | }
  88  |       // Save product
  89  |       await this.page.locator('#ProductInfoSave').click();
  90  |       console.log('Product Info saved');
  91  | 
  92  |       // Turn product back ON
  93  |       await statusCheckbox.click();
  94  |       await this.page.locator('#ProductAlertOK').click();
  95  | 
  96  |       console.log('Product Alert OK clicked');
  97  | 
  98  |       // Navigate home
  99  |       await this.page.locator('#AdminHomeLink').click();
  100 | 
  101 |       console.log('Product setup completed:', data.productType);
  102 | 
  103 |     } catch (error: any) {
  104 |       console.error('Product Setup Failed:', error.message);
  105 |       throw error;
  106 |     }
  107 |   }
  108 | }
```