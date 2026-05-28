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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2NzMzNzN9.aG2b71z2rTjXpVHDrshDNZeR1hq_DfQn069cW-woo-g&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2ODA1NzN9.4NLkpChatjgpPhuWvjBcKwqGmLJRgWGAqR0TjTajRssbrrpfcv&action=editor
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
  34  |       // Search product
  35  | await this.xpath.productsSearchBox.fill(data.productType);
  36  | await this.page.keyboard.press('Enter');
  37  | 
  38  | await expect(this.xpath.editLink.first()).toBeVisible({
  39  |   timeout: 60000
  40  | });
  41  | 
  42  | // Optional small stabilization wait
  43  | await this.page.waitForTimeout(2000);
  44  | 
  45  | await Promise.all([
  46  |   this.page.waitForURL(/\/admin\/products\/edit\/\d+/, {
  47  |     timeout: 120000
  48  |   }),
  49  |   this.xpath.editLink.first().click()
  50  | ]);
  51  | 
  52  | console.log("Navigated URL:", this.page.url());
  53  | 
  54  | await this.page.waitForLoadState('domcontentloaded');
  55  | 
  56  | // Wait for loader to disappear
  57  | const loader = this.page.locator('.loading, .spinner, .overlay');
  58  | 
  59  | if (await loader.count()) {
  60  |   await loader.waitFor({
  61  |     state: 'hidden',
  62  |     timeout: 120000
  63  |   });
  64  | }
  65  | 
  66  | // Wait for Save button
  67  | const saveButton = this.page.getByRole('button', { name: /save/i });
> 68  | await expect(saveButton).toBeVisible({
      |                          ^ Error: expect(locator).toBeVisible() failed
  69  |   timeout: 120000
  70  | });
  71  | 
  72  | const statusToggle = this.xpath.productStatus;
  73  | await expect(this.xpath.productStatus).toBeVisible();
  74  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  75  |       console.log('Checkbox selected:', isActive);
  76  | 
  77  |       if (isActive) {
  78  |         console.log('Product is ACTIVE. Turning OFF...');
  79  |         await statusToggle.click();
  80  | 
  81  |         await this.xpath.productAlertOK.click();
  82  |         await this.page.waitForTimeout(5000);
  83  |       }
  84  | 
  85  |       // Update product code
  86  |       const codeBox = this.xpath.ProductCodeTextBox;
  87  |         await codeBox.click();
  88  |       await codeBox.fill(data.productType);
  89  | 
  90  |       // Pricing section
  91  | await this.xpath.collapseAll.click();
  92  | await this.xpath.prodPricing.click();
  93  | 
  94  |       const basePriceBox = this.xpath.BasePriceTextBox;
  95  |       await basePriceBox.click();
  96  |      for (let i = 0; i <= 5; i++) {
  97  |          await this.page.keyboard.press('Backspace');  // your code here
  98  |         }
  99  |     await basePriceBox.fill(String(data.productBasePrice));
  100 | 
  101 |       // Download price
  102 |     const downloadBox = this.xpath.downloadPrice;
  103 |          for (let i = 0; i <= 5; i++) {
  104 |          await this.page.keyboard.press('Backspace');  // your code here
  105 |         }
  106 |     await downloadBox.fill(String(data.downloadPrice));
  107 | 
  108 |       // Advanced section
  109 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  110 | 
  111 | const taxToggle = this.xpath.taxExemptCheckBox;
  112 | 
  113 | // get current state
  114 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  115 | 
  116 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  117 |   if (!isOn) {
  118 |     await taxToggle.click();
  119 |   }
  120 |   console.log('Tax Exempt set to YES');
  121 | } else {
  122 |   if (isOn) {
  123 |     await taxToggle.click();
  124 |   }
  125 |   console.log('Tax Exempt set to NO');
  126 | }
  127 |       // Save product
  128 |     await this.xpath.productInfoSave.click();
  129 |       console.log('Product Info saved');
  130 | 
  131 |       // Turn product back ON
  132 |       await statusToggle.click();
  133 |      await this.xpath.productAlertOK.click();
  134 | 
  135 |       console.log('Product Alert OK clicked');
  136 | 
  137 |       // Navigate home
  138 |      await this.xpath.adminHomeLink.click();
  139 | 
  140 |       console.log('Product setup completed:', data.productType);
  141 | 
  142 |     } catch (error: any) {
  143 |       console.error('Product Setup Failed:', error.message);
  144 |       throw error;
  145 |     }
  146 |   }
  147 | }
```