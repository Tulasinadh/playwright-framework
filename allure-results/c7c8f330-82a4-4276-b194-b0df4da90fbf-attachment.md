# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:13:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//input[@placeholder=\'Unit Price\']') to be visible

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
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMjEyMDd9.LsqSzozkE8CUtjjYjl7NjzJEjDjvYPUT_NOHv8kMITA&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMjg0MDd9.b7vjNALh7SZ_NecagB-PxEPIjE4r_gvHhbclKXmyThoziezrrq&action=editor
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
              - link "Home" [ref=e131] [cursor=pointer]:
                - /url: /admin/home
              - generic [ref=e132]: /
            - listitem [ref=e133]:
              - link "Pricing" [ref=e134] [cursor=pointer]:
                - /url: /admin/pricing
              - generic [ref=e135]: /
            - listitem [ref=e136]:
              - generic [ref=e137]: Price Details
          - generic [ref=e138]:
            - generic [ref=e139]:
              - button "Back" [ref=e140] [cursor=pointer]:
                - img [ref=e141]
              - heading "Price Details for Price_AT" [level=1] [ref=e143]
            - generic [ref=e145]:
              - generic [ref=e149]:
                - searchbox "Search Price Code Detail..." [ref=e150]
                - img [ref=e151]
              - button "Price Details" [disabled] [ref=e154]:
                - img [ref=e155]
                - generic [ref=e157]: Price Details
            - generic [ref=e158]:
              - table [ref=e160]:
                - rowgroup [ref=e161]:
                  - row "Min. Qty Max Qty Unit Type Unit Price Shipping Wt. Shipping Unit Type Actions" [ref=e162]:
                    - columnheader "Min. Qty" [ref=e163] [cursor=pointer]
                    - columnheader "Max Qty" [ref=e164] [cursor=pointer]
                    - columnheader "Unit Type" [ref=e165] [cursor=pointer]
                    - columnheader "Unit Price" [ref=e166] [cursor=pointer]
                    - columnheader "Shipping Wt." [ref=e167] [cursor=pointer]
                    - columnheader "Shipping Unit Type" [ref=e168] [cursor=pointer]
                    - columnheader "Actions" [ref=e169] [cursor=pointer]
                - rowgroup [ref=e170]:
                  - row "1 10 Flat Rate $0.00 0.0000" [ref=e171]:
                    - cell "1" [ref=e172]
                    - cell "10" [ref=e173]
                    - cell "Flat Rate" [ref=e174]
                    - cell "$0.00" [ref=e175]
                    - cell "0.0000" [ref=e176]
                    - cell [ref=e177]
                    - cell [ref=e178]:
                      - button "Edit" [ref=e179] [cursor=pointer]:
                        - img [ref=e180]
                      - button "Delete" [ref=e183] [cursor=pointer]:
                        - img [ref=e184]
                  - row "11 20 Per Piece $12.74 0.0000" [ref=e187]:
                    - cell "11" [ref=e188]
                    - cell "20" [ref=e189]
                    - cell "Per Piece" [ref=e190]
                    - cell "$12.74" [ref=e191]
                    - cell "0.0000" [ref=e192]
                    - cell [ref=e193]
                    - cell [ref=e194]:
                      - button "Edit" [ref=e195] [cursor=pointer]:
                        - img [ref=e196]
                      - button "Delete" [ref=e199] [cursor=pointer]:
                        - img [ref=e200]
                  - row "21 30 Per Piece $12.74 0.0000" [ref=e203]:
                    - cell "21" [ref=e204]
                    - cell "30" [ref=e205]
                    - cell "Per Piece" [ref=e206]
                    - cell "$12.74" [ref=e207]
                    - cell "0.0000" [ref=e208]
                    - cell [ref=e209]
                    - cell [ref=e210]:
                      - button "Edit" [ref=e211] [cursor=pointer]:
                        - img [ref=e212]
                      - button "Delete" [ref=e215] [cursor=pointer]:
                        - img [ref=e216]
                  - row "31 40 Per Piece $1.23 0.0000" [ref=e219]:
                    - cell "31" [ref=e220]
                    - cell "40" [ref=e221]
                    - cell "Per Piece" [ref=e222]
                    - cell "$1.23" [ref=e223]
                    - cell "0.0000" [ref=e224]
                    - cell [ref=e225]
                    - cell [ref=e226]:
                      - button "Edit" [ref=e227] [cursor=pointer]:
                        - img [ref=e228]
                      - button "Delete" [ref=e231] [cursor=pointer]:
                        - img [ref=e232]
                  - row "41 50 Per Piece $12.74 0.0000" [ref=e235]:
                    - cell "41" [ref=e236]
                    - cell "50" [ref=e237]
                    - cell "Per Piece" [ref=e238]
                    - cell "$12.74" [ref=e239]
                    - cell "0.0000" [ref=e240]
                    - cell [ref=e241]
                    - cell [ref=e242]:
                      - button "Edit" [ref=e243] [cursor=pointer]:
                        - img [ref=e244]
                      - button "Delete" [ref=e247] [cursor=pointer]:
                        - img [ref=e248]
                  - row "51 up Per Piece $7.43 0.0000" [ref=e251]:
                    - cell "51" [ref=e252]
                    - cell "up" [ref=e253]
                    - cell "Per Piece" [ref=e254]
                    - cell "$7.43" [ref=e255]
                    - cell "0.0000" [ref=e256]
                    - cell [ref=e257]
                    - cell [ref=e258]:
                      - button "Edit" [ref=e259] [cursor=pointer]:
                        - img [ref=e260]
                      - button "Delete" [ref=e263] [cursor=pointer]:
                        - img [ref=e264]
              - generic [ref=e268]:
                - generic [ref=e269]:
                  - generic [ref=e270]:
                    - generic [ref=e271]: "Rows per page:"
                    - combobox [ref=e272]:
                      - option "5"
                      - option "10" [selected]
                      - option "20"
                      - option "50"
                      - option "100"
                  - generic [ref=e273]: 1-6 of 6
                - generic [ref=e274]:
                  - button "First Page" [disabled] [ref=e275]:
                    - img [ref=e276]
                  - button "Previous Page" [disabled] [ref=e279]:
                    - img [ref=e280]
                  - button "1" [ref=e283] [cursor=pointer]
                  - button "Next Page" [disabled] [ref=e284]:
                    - img [ref=e285]
                  - button "Last Page" [disabled] [ref=e287]:
                    - img [ref=e288]
    - button "Open Help Chat" [ref=e292] [cursor=pointer]:
      - img [ref=e293]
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
  21  |       await this.xpath.pricingIcon.click();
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
  50  |         await editBtn.waitFor({ state: 'visible' });
  51  |           await editBtn.click();
  52  |           console.log(`✏️ Editing price row for qty: ${inputQty}`);
  53  |           break;
  54  |         }
  55  |       }
  56  | 
  57  |       // =========================
  58  |       // PRICE ENTRY
  59  |       // =========================
> 60  |        await this.xpath.priceEnterTextBox.waitFor({state: 'visible'});
      |                                           ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  61  |     await this.xpath.priceEnterTextBox.click();
  62  |     for (let i = 0; i < 5; i++) {
  63  |     await this.xpath.priceEnterTextBox.press('Backspace');
  64  | }
  65  | 
  66  |     //  await this.page.keyboard.press('Control+A');
  67  |      // await this.page.keyboard.press('Backspace');
  68  | 
  69  |       const isFlat = Number(data.productPricePP) === 0;
  70  | 
  71  |       if (isFlat) {
  72  |         console.log('💰 Applying FLAT RATE price');
  73  | 
  74  |         await this.xpath.priceEnterTextBox.fill(data.productPriceFR);
  75  | 
  76  |         await this.xpath.priceTypeDropDown.click();
  77  |         await this.page.keyboard.press('Home');
  78  |         await this.page.keyboard.press('Enter');
  79  |       } else {
  80  |         console.log('💰 Applying ITEM PER PRICE');
  81  | 
  82  |         await this.xpath.priceEnterTextBox.fill(data.productPricePP);
  83  | 
  84  |         await this.xpath.priceTypeDropDown.click();
  85  |         await this.page.keyboard.press('Home');
  86  |         await this.page.keyboard.press('ArrowDown');
  87  |         await this.page.keyboard.press('Enter');
  88  |       }
  89  | 
  90  |       // =========================
  91  |       // WEIGHT HANDLING
  92  |       // =========================
  93  |       await this.xpath.weightEnterTextBox.click();
  94  |       await this.page.keyboard.press('Control+A');
  95  |       await this.page.keyboard.press('Backspace');
  96  | 
  97  |  const isNoWeight =
  98  |   Number(data.weightDecimalText) === 0 ||
  99  |   data.weightType === '--Select--';
  100 | 
  101 |       if (isNoWeight) {
  102 |         console.log('⚠️ No shipping weight applied');
  103 |         await this.xpath.weightEnterTextBox.fill('0');
  104 |       } else {
  105 |         console.log(`⚖️ Setting weight: ${data.weightDecimalText}`);
  106 | 
  107 |         await this.xpath.weightEnterTextBox.fill(data.weightDecimalText);
  108 | 
  109 |         const currentType =
  110 |           (await this.xpath.selectShippingDropdown.innerText()).trim();
  111 | 
  112 |         await this.xpath.shippingTypeDropdown.click();
  113 |         await this.page.keyboard.type(data.weightType);
  114 | 
  115 |         if (data.weightType === currentType) {
  116 |           await this.page.keyboard.press('Home');
  117 |           await this.page.keyboard.press('ArrowDown');
  118 |           await this.page.keyboard.press('Enter');
  119 |         } else {
  120 |           await this.page.keyboard.press('Home');
  121 |           await this.page.keyboard.press('ArrowDown');
  122 |           await this.page.keyboard.press('ArrowDown');
  123 |           await this.page.keyboard.press('Enter');
  124 |         }
  125 |       }
  126 | 
  127 |       // =========================
  128 |       // SAVE
  129 |       // =========================
  130 |       await this.xpath.priceDetailsSaveButton.click();
  131 |      await this.page.waitForLoadState('networkidle');
  132 |       console.log('✅ Price details saved successfully');
  133 | 
  134 |       await this.xpath.adminHomeLink.click();
  135 |       await this.page.waitForLoadState('networkidle');
  136 |       console.log('🏠 Returned to Admin Home');
  137 | 
  138 |       console.log('================ PRODUCT PRICING END ================');
  139 |     } catch (e: any) {
  140 |       console.error('❌ Pricing setup failed:', e.message);
  141 |       throw e;
  142 |     }
  143 |   }
  144 | }
```