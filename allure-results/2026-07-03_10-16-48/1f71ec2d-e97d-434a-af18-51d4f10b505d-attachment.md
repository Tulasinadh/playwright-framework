# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:22:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//a[normalize-space()=\'Promotions\']')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('//a[normalize-space()=\'Promotions\']')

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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3ODMwNTc2MTd9.pfeui1sZxQ2B9oAG-xnRVw_MgLFxLsX7KCDdHL_EFnI&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3ODMwNjQ4MTd9.GMbFsVVRS0PnDDVMkMLbs38Q88r2vqcRJDI5yIySRn4thufspl&action=editor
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
  1   | import { Page,expect } from '@playwright/test';
  2   | import { DiscountData } from './Admin_types';
  3   | import { Property } from '../Utilities/Property';
  4   | import { } from '../Admin/General_Setting';
  5   | 
  6   | export class DiscountPage {
  7   | 
  8   |   constructor(
  9   |     private page: Page,
  10  |     private xpath: any
  11  |   ) {}
  12  | 
  13  |   async handlePopupIfPresent() {
  14  | 
  15  |     try {
  16  | 
  17  |       if (await this.xpath.productAlertOK?.isVisible()) {
  18  | 
  19  |         await this.xpath.productAlertOK.click();
  20  | 
  21  |         console.log('Popup handled');
  22  |       }
  23  | 
  24  |     } catch {
  25  | 
  26  |       console.log('No popup present');
  27  |     }
  28  |   }
  29  | async discount(data: DiscountData) {
  30  |         if (data.enablePromotionsOrDiscounts!== 'ON') {
  31  |         console.log('Promotions disabled. Skipping Discount setup.');
  32  |         return;
  33  |       }
  34  |       else{
  35  |         await this.discountsetting(data);
  36  |       }
  37  | }
  38  |   async discountsetting(data: DiscountData) {
  39  | 
  40  |     try {
  41  | 
  42  |       console.log('=========== DISCOUNT SETUP START ===========');
  43  | 
  44  |       // =====================================
  45  |       // NAVIGATE TO PROMOTIONS
  46  |       // =====================================
  47  |       if (await this.xpath.promotionsIconL1.isVisible()) {
  48  |         await this.xpath.promotionsIconL1.click();
  49  |         console.log('Clicked Promotions Icon');
  50  |       } else {
  51  |         console.log('Promotions icon not visible - using fallback');
  52  |         await this.xpath.product.click();
> 53  |                 await expect(this.xpath.promotionsIconL1).toBeVisible({
      |                                                           ^ Error: expect(locator).toBeVisible() failed
  54  |                   timeout: 10000
  55  |                 });
  56  | /*
  57  |               if (await this.xpath.promotionsIconL1.isVisible()) {
  58  |         await this.xpath.promotionsIconL1.click(); 
  59  |         console.log('Clicked Promotions Icon');
  60  |       }
  61  |       else{
  62  |         throw new Error('Promotions icon not visible after fallback - check in GeneralSettings  if Promotions is Enabled or Not');
  63  |       }
  64  | 
  65  | */
  66  |       }
  67  |         await this.page.waitForURL('**/admin/promotions');
  68  |         await this.page.waitForLoadState('networkidle');
  69  |         console.log('Navigated to Promotion section');
  70  | 
  71  |       // =====================================
  72  |       // SEARCH PROMOTION
  73  |       // =====================================
  74  | 
  75  |       await this.xpath.promotionsSearch.fill(
  76  |         Property.DiscountName
  77  |       );
  78  | 
  79  |       console.log(
  80  |         `Searching Promotion: ${Property.DiscountName}`
  81  |       );
  82  | 
  83  |       await this.xpath.promotionsEdit.click();
  84  | 
  85  |       console.log('Clicked Edit');
  86  | 
  87  |       // =====================================
  88  |       // DISCOUNT PERCENTAGE TOGGLE
  89  |       // =====================================
  90  | 
  91  |       await this.xpath
  92  |         .promotionDiscountToggle
  93  |         .waitFor({
  94  |           state: 'visible'
  95  |         });
  96  | 
  97  |       const toggleState =
  98  |         await this.xpath
  99  |           .promotionDiscountToggle
  100 |           .isChecked();
  101 | 
  102 |       console.log(
  103 |         `Current Toggle State: ${toggleState}`
  104 |       );
  105 | 
  106 |       if (
  107 |         data.discPer=== 'N' &&
  108 |         toggleState
  109 |       ) {
  110 | 
  111 |         await this.xpath
  112 |           .promotionDiscountToggle
  113 |           .click();
  114 | 
  115 |         console.log(
  116 |           'Discount Percentage Toggle OFF'
  117 |         );
  118 | 
  119 |       } else if (
  120 |         data.discPer!== 'N' &&
  121 |         !toggleState
  122 |       ) {
  123 | 
  124 |         await this.xpath
  125 |           .promotionDiscountToggle
  126 |           .click();
  127 | 
  128 |         console.log(
  129 |           'Discount Percentage Toggle ON'
  130 |         );
  131 |       }
  132 | 
  133 |       // =====================================
  134 |       // ACTIVE TOGGLE
  135 |       // =====================================
  136 | 
  137 |       const activeStatus =
  138 |         await this.xpath
  139 |           .promotionDiscountActive
  140 |           .isChecked();
  141 | 
  142 | const isZeroDiscount =
  143 |   ['0', '0.00', '0.000', '0.0000']
  144 |     .includes(String(data.discount));
  145 | 
  146 |       if (isZeroDiscount) {
  147 | 
  148 |         console.log(
  149 |           'Discount value is zero'
  150 |         );
  151 | 
  152 |         if (activeStatus) {
  153 | 
```