# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Test timeout of 500000ms exceeded.
```

```
Error: locator.click: Test timeout of 500000ms exceeded.
Call log:
  - waiting for locator('//a[normalize-space()=\'Pricing\']')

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
        - button "Products" [active] [ref=e58] [cursor=pointer]:
          - generic [ref=e59]:
            - img [ref=e60]
            - generic [ref=e64]: Products
          - img [ref=e65]
        - link "Themes" [ref=e68] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2ODEyMjZ9.5n73DErQVK1CTvewiIr7NGm6rKzqVSyDgvj5lwc3mkA&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2ODg0MjZ9.82Xvlcua95SfLm9cGAurGt3YLpG3owRuvPxpmP3BeQYkmzsmyn&action=editor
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
      - generic [ref=e107]:
        - list [ref=e109]:
          - listitem [ref=e110]:
            - generic [ref=e111]: Home
        - heading "Dashboard" [level=1] [ref=e113]
        - generic [ref=e114]:
          - generic "view Users" [ref=e115] [cursor=pointer]:
            - generic [ref=e116]:
              - generic [ref=e117]:
                - paragraph [ref=e118]: Total Users
                - paragraph [ref=e119]: "58"
              - img [ref=e120]
          - generic "View Products" [ref=e125] [cursor=pointer]:
            - generic [ref=e126]:
              - generic [ref=e127]:
                - paragraph [ref=e128]: Products
                - paragraph [ref=e129]: "16"
              - img [ref=e130]
          - generic "View Today's Orders" [ref=e134] [cursor=pointer]:
            - generic [ref=e135]:
              - generic [ref=e136]:
                - paragraph [ref=e137]: Orders (Today)
                - paragraph [ref=e138]: "0"
              - img [ref=e139]
  - button "Open Help Chat" [ref=e144] [cursor=pointer]:
    - img [ref=e145]
```

# Test source

```ts
  1   | import { Page, expect } from '@playwright/test';
  2   | import { TestData } from './Admin_types';
  3   | import { Property } from '../Utilities/Property';
  4   | export class ProductPricingPage {
  5   |   constructor(private page: Page, private xpath: any) {}
  6   | 
  7   |   // =========================
  8   |   // ITEM PER PRICE CONFIG
  9   |   // =========================
  10  |   async itemPerPrice(data:TestData)
  11  |    {
  12  |     try {
  13  |       console.log('================ PRODUCT PRICING START ================');
  14  |  //const Pro1 = new Property();
  15  |       // =========================
  16  |       // NAVIGATE TO PRODUCT
  17  |       // =========================
  18  |       await this.xpath.product.click();
  19  |       console.log('➡️ Navigated to Product section');
  20  | 
> 21  |       await this.xpath.pricingIcon.click();
      |                                    ^ Error: locator.click: Test timeout of 500000ms exceeded.
  22  |       console.log('➡️ Opened Pricing settings');
  23  | 
  24  |       await this.xpath.pricingSearchBox.fill(String(Property.ProductPriceCode));
  25  |       console.log(`🔍 Searched Product Code: ${Property.ProductPriceCode}`);
  26  | await this.xpath.priceDetailsLink.waitFor({ state: 'visible' });
  27  |       await this.xpath.priceDetailsLink.click();
  28  | 
  29  |       // =========================
  30  |       // FIND PRICE ROW BASED ON QTY RANGE
  31  |       // =========================
  32  |       const inputQty = Number(data.quantity);
  33  | 
  34  |       const rows = await this.page.locator('//tbody/tr').all();
  35  | 
  36  |       for (let i = 0; i < rows.length; i++) {
  37  |         const row = rows[i];
  38  | 
  39  |         const minQtyText = await row.locator('td').nth(0).innerText();
  40  |         const maxQtyText = await row.locator('td').nth(1).innerText();
  41  | 
  42  |         const minQty = Number(minQtyText.trim());
  43  |         const maxQty =
  44  |           maxQtyText.trim().toLowerCase() === 'up'
  45  |             ? 999999
  46  |             : Number(maxQtyText.trim());
  47  | 
  48  |         if (inputQty >= minQty && inputQty <= maxQty) {
  49  |           const editBtn = row.locator('td:nth-child(7) button:first-child');
  50  |         await editBtn.waitFor({ state: 'visible'});
  51  |           await editBtn.click();
  52  |           await this.page.waitForTimeout(1000); // or better locator wait
  53  |           console.log(`✏️ Editing price row for qty: ${inputQty}`);
  54  |           break;
  55  |         }
  56  |       }
  57  | 
  58  |       // =========================
  59  |       // PRICE ENTRY
  60  |       // =========================
  61  |       await this.page.waitForLoadState('networkidle');
  62  |       await this.page.waitForLoadState('domcontentloaded');
  63  |        await this.xpath.priceEnterTextBox.waitFor({state: 'visible',timeout: 60000});
  64  |     await this.xpath.priceEnterTextBox.click();
  65  |     for (let i = 0; i < 5; i++) {
  66  |     await this.xpath.priceEnterTextBox.press('Backspace');
  67  | }
  68  | 
  69  |     //  await this.page.keyboard.press('Control+A');
  70  |      // await this.page.keyboard.press('Backspace');
  71  | 
  72  |       const isFlat = Number(data.productPricePP) === 0;
  73  | 
  74  |       if (isFlat) {
  75  |         console.log('💰 Applying FLAT RATE price');
  76  | 
  77  |         await this.xpath.priceEnterTextBox.fill(data.productPriceFR);
  78  | 
  79  |         await this.xpath.priceTypeDropDown.click();
  80  |         await this.page.keyboard.press('Home');
  81  |         await this.page.keyboard.press('Enter');
  82  |       } else {
  83  |         console.log('💰 Applying ITEM PER PRICE');
  84  | 
  85  |         await this.xpath.priceEnterTextBox.fill(data.productPricePP);
  86  | 
  87  |         await this.xpath.priceTypeDropDown.click();
  88  |         await this.page.keyboard.press('Home');
  89  |         await this.page.keyboard.press('ArrowDown');
  90  |         await this.page.keyboard.press('Enter');
  91  |       }
  92  | 
  93  |       // =========================
  94  |       // WEIGHT HANDLING
  95  |       // =========================
  96  |       await this.xpath.weightEnterTextBox.click();
  97  |       await this.page.keyboard.press('Control+A');
  98  |       await this.page.keyboard.press('Backspace');
  99  | 
  100 |  const isNoWeight =
  101 |   Number(data.weightDecimalText) === 0 ||
  102 |   data.weightType === '--Select--';
  103 | 
  104 |       if (isNoWeight) {
  105 |         console.log('⚠️ No shipping weight applied');
  106 |         await this.xpath.weightEnterTextBox.fill('0');
  107 |       } else {
  108 |         console.log(`⚖️ Setting weight: ${data.weightDecimalText}`);
  109 | 
  110 |         await this.xpath.weightEnterTextBox.fill(data.weightDecimalText);
  111 | 
  112 |         const currentType =
  113 |           (await this.xpath.selectShippingDropdown.innerText()).trim();
  114 | 
  115 |         await this.xpath.shippingTypeDropdown.click();
  116 |         await this.page.keyboard.type(data.weightType);
  117 | 
  118 |         if (data.weightType === currentType) {
  119 |           await this.page.keyboard.press('Home');
  120 |           await this.page.keyboard.press('ArrowDown');
  121 |           await this.page.keyboard.press('Enter');
```