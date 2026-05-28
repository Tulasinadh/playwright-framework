# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:12:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('xpath=(//*[name()=\'svg\'][@class=\'lucide lucide-chevron-right\'])[3]')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - paragraph [ref=e6]: General configuration saved successfully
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
          - button "Products" [ref=e66] [cursor=pointer]:
            - generic [ref=e67]:
              - img [ref=e68]
              - generic [ref=e72]: Products
            - img [ref=e73]
          - link "Themes" [ref=e76] [cursor=pointer]:
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMDk0NDR9.sOlFdUhLg0-i5TADh-DInhF_aKQAhQgas5JCQNK7YM8&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMTY2NDR9.4vkSHwBGaDojLqB10BUoHcLDQAhC2MEFdcsnj9EwXEszcmbxtc&action=editor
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
        - generic [ref=e115]:
          - list [ref=e117]:
            - listitem [ref=e118]:
              - link "Home" [ref=e119] [cursor=pointer]:
                - /url: /admin/home
              - generic [ref=e120]: /
            - listitem [ref=e121]:
              - link "Settings" [ref=e122] [cursor=pointer]:
                - /url: /admin/settings
              - generic [ref=e123]: /
            - listitem [ref=e124]:
              - generic [ref=e125]: Shipping
          - generic [ref=e126]:
            - button "Back" [ref=e127] [cursor=pointer]:
              - img [ref=e128]
            - heading "Shipping" [level=1] [ref=e130]
          - generic [ref=e132]:
            - generic [ref=e136]:
              - searchbox "Search setting..." [ref=e137]
              - img [ref=e138]
            - button "Filter Sections 3" [ref=e142] [cursor=pointer]:
              - img [ref=e143]
              - generic [ref=e145]: Filter Sections
              - generic [ref=e146]: "3"
            - button "Collapse All" [ref=e147] [cursor=pointer]
            - button "Save" [ref=e148] [cursor=pointer]
          - generic [ref=e149]:
            - generic [ref=e150]:
              - generic [ref=e152] [cursor=pointer]:
                - img [ref=e153]
                - heading "Shipping Settings" [level=3] [ref=e156]
              - generic [ref=e159]:
                - paragraph [ref=e161]: Note - Shipping Price Basis is required if Shipping Basis is 'Order' and 'Split Ship'
                - generic [ref=e163]:
                  - generic [ref=e164]:
                    - generic [ref=e165]: Shipping Basis
                    - generic [ref=e166]: "*"
                  - paragraph [ref=e167]: Select basis for shipping address management and shipping calculation
                  - generic [ref=e170]:
                    - log [ref=e172]
                    - generic [ref=e173]:
                      - generic [ref=e174]:
                        - generic [ref=e175]: Order
                        - combobox [ref=e177]
                      - img [ref=e181]
                - generic [ref=e184]:
                  - generic [ref=e185]:
                    - generic [ref=e186]: Shipping Price Basis
                    - generic [ref=e187]: "*"
                  - paragraph [ref=e188]: Select method for calculating shipping prices
                  - generic [ref=e191]:
                    - log [ref=e193]
                    - generic [ref=e194]:
                      - generic [ref=e195]:
                        - generic [ref=e196]: Consolidated
                        - combobox [ref=e198]
                      - img [ref=e202]
                - generic [ref=e206]:
                  - generic [ref=e208]: Default Fulfillment Location
                  - paragraph [ref=e209]: Select default location for shipping cost calculation and order fulfillment
                  - generic [ref=e212]:
                    - log [ref=e214]
                    - generic [ref=e215]:
                      - generic [ref=e216]:
                        - generic [ref=e217]: inventory SFTP
                        - combobox [ref=e219]
                      - img [ref=e223]
                - generic [ref=e227]:
                  - generic [ref=e229]: Default Package Weight for Consolidated Shipping
                  - paragraph [ref=e230]: Select package weight (1–100 lbs) for consolidated shipping; default is 25 lbs
                  - generic [ref=e233]:
                    - log [ref=e235]
                    - generic [ref=e236]:
                      - generic [ref=e237]:
                        - generic [ref=e238]: "47"
                        - combobox [ref=e240]
                      - generic [ref=e241]:
                        - img [ref=e243]
                        - img [ref=e247]
                - generic [ref=e250]:
                  - checkbox [checked] [ref=e253] [cursor=pointer]
                  - generic [ref=e254]:
                    - generic [ref=e256]: Enable Weight per Package
                    - paragraph [ref=e257]: Enable weight per package to assign a default of 25 lbs per package for all items without an assigned weight
                - generic [ref=e259]:
                  - checkbox [ref=e262] [cursor=pointer]
                  - generic [ref=e263]:
                    - generic [ref=e265]: Use Order Shipping/Handling Fee
                    - paragraph [ref=e266]: Enable consideration of Order Shipping/Handling Fee
                - generic [ref=e268]:
                  - checkbox [ref=e271] [cursor=pointer]
                  - generic [ref=e272]:
                    - generic [ref=e274]: Enable Ship to Store Option
                    - paragraph [ref=e275]: Enable display of nearby Ship-to-Store locations during checkout
                - generic [ref=e277]:
                  - checkbox [ref=e280] [cursor=pointer]
                  - generic [ref=e281]:
                    - generic [ref=e283]: Enable Free Shipping
                    - paragraph [ref=e284]: Enable free shipping based on set criteria
                - generic [ref=e287]:
                  - checkbox [ref=e290] [cursor=pointer]
                  - generic [ref=e291]:
                    - generic [ref=e293]: Always display Shipping in Checkout
                    - paragraph [ref=e294]: Display shipping address on checkout and related pages for all order types
            - generic [ref=e295]:
              - generic [ref=e297] [cursor=pointer]:
                - img [ref=e298]
                - heading "Custom Shipping Methods" [level=3] [ref=e301]
              - generic [ref=e303]:
                - button "Shipping Method" [ref=e308] [cursor=pointer]:
                  - img [ref=e309]
                  - generic [ref=e311]: Shipping Method
                - generic [ref=e312]:
                  - table [ref=e314]:
                    - rowgroup [ref=e315]:
                      - row "Name Custom Label Lead Time Days Status Action" [ref=e316]:
                        - columnheader "Name" [ref=e317] [cursor=pointer]
                        - columnheader "Custom Label" [ref=e318] [cursor=pointer]
                        - columnheader "Lead Time Days" [ref=e319] [cursor=pointer]
                        - columnheader "Status" [ref=e320] [cursor=pointer]
                        - columnheader "Action" [ref=e321] [cursor=pointer]
                    - rowgroup [ref=e322]:
                      - row "Custom_Ship shipping_AT 0 Active" [ref=e323]:
                        - cell "Custom_Ship" [ref=e324]
                        - cell "shipping_AT" [ref=e325]
                        - cell "0" [ref=e326]
                        - cell "Active" [ref=e327]:
                          - generic [ref=e328]: Active
                        - cell [ref=e329]:
                          - generic [ref=e330]:
                            - button "Edit" [ref=e331] [cursor=pointer]:
                              - img [ref=e332]
                            - button "Delete" [ref=e335] [cursor=pointer]:
                              - img [ref=e336]
                            - button "PriceDetails" [ref=e339] [cursor=pointer]:
                              - img [ref=e340]
                  - generic [ref=e344]:
                    - generic [ref=e345]:
                      - generic [ref=e346]:
                        - generic [ref=e347]: "Rows per page:"
                        - combobox [ref=e348]:
                          - option "5"
                          - option "10" [selected]
                          - option "20"
                          - option "50"
                          - option "100"
                      - generic [ref=e349]: 1-1 of 1
                    - generic [ref=e350]:
                      - button "First Page" [disabled] [ref=e351]:
                        - img [ref=e352]
                      - button "Previous Page" [disabled] [ref=e355]:
                        - img [ref=e356]
                      - button "1" [ref=e359] [cursor=pointer]
                      - button "Next Page" [disabled] [ref=e360]:
                        - img [ref=e361]
                      - button "Last Page" [disabled] [ref=e363]:
                        - img [ref=e364]
            - generic [ref=e367]:
              - generic [ref=e369] [cursor=pointer]:
                - img [ref=e370]
                - heading "Carrier Shipping Methods" [level=3] [ref=e373]
              - generic [ref=e376]:
                - generic [ref=e378]:
                  - text: "Note: To configure the connection details, navigate to Home / Settings /"
                  - button "Integrations." [ref=e379] [cursor=pointer]
                - generic [ref=e380]:
                  - button [ref=e381] [cursor=pointer]:
                    - img [ref=e382]
                  - generic [ref=e387]: FEDEX
                - generic [ref=e388]:
                  - button [ref=e389] [cursor=pointer]:
                    - img [ref=e390]
                  - generic [ref=e395]: UPS
    - button "Open Help Chat" [ref=e397] [cursor=pointer]:
      - img [ref=e398]
```

# Test source

```ts
  1   | import { Page } from '@playwright/test';
  2   | import { TestData } from '../Admin/Admin_types';
  3   | 
  4   | export class ShippingSettingsPage {
  5   |   constructor(private page: Page, private xpath: any) {}
  6   | 
  7   |   // =========================
  8   |   // MAIN METHOD
  9   |   // =========================
  10  |   async configureShippingSettings(data: TestData) {
  11  | 
  12  |     // =========================
  13  |     // NAVIGATE TO SHIPPING TAB
  14  |     // =========================
  15  |     await this.xpath.shippingSettings.click();
  16  |     console.log('🚚 Navigated to Shipping Settings');
  17  | 
  18  |     // =========================
  19  |     // WEIGHT PER PACKAGE TOGGLE
  20  |     // =========================
  21  |     const weightToggle = this.xpath.enableWeightPackage;
  22  | 
  23  |     const isSelected = await weightToggle.isChecked();
  24  |     const weightValue = data.weightPerPackage?.trim();
  25  | 
  26  |     if (isSelected && weightValue.toLowerCase() === 'uncheck') {
  27  |       await weightToggle.click();
  28  |       console.log('Weight per Package → OFF');
  29  |     } else if (!isSelected && weightValue.toLowerCase() !== 'uncheck') {
  30  |       await weightToggle.click();
  31  |       console.log('Weight per Package → ON');
  32  |     } else {
  33  |       console.log('No change for Weight per Package');
  34  |     }
  35  | 
  36  |     // =========================
  37  |     // WEIGHT TYPE (KGS / LBS)
  38  |     // =========================
  39  |     if (data.weightType === 'LBS') {
  40  |       await this.xpath.upsDropdown.click();
  41  |       await this.xpath.upsShippingSelectBox.click();
  42  |       console.log('UPS Shipping configured (LBS)');
  43  |     }
  44  | 
  45  |     if (data.weightType === 'KGS') {
  46  |       await this.xpath.uspsDropdown.click();
  47  |       await this.xpath.uspsShippingSelectBox.click();
  48  |       console.log('USPS Shipping configured (KGS)');
  49  |     }
  50  | 
  51  |     // =========================
  52  |     // DEFAULT / SELECT CASE
  53  |     // =========================
  54  |     if (data.weightType === '--Select--') {
  55  | 
> 56  |       await this.xpath.uspsDropdown.click();
      |                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  57  | 
  58  |       const uspsPriority = this.xpath.uspsPrioritySelectBox;
  59  |       const isUspsSelected = await uspsPriority.isChecked();
  60  | 
  61  |       if (isUspsSelected) {
  62  |         await this.xpath.uspsShippingSelectBox.click();
  63  |         console.log('USPS shipping option toggled OFF');
  64  |       } else {
  65  |         console.log('USPS already in desired state');
  66  |       }
  67  | 
  68  |       // =========================
  69  |       // SHIPPING / HANDLING FEE
  70  |       // =========================
  71  |       const feeToggle = this.xpath.orderShippingHandlingFee;
  72  |       const feeValue = data.userOrderShippingHandlingFee;
  73  | 
  74  |       const isFeeEnabled = await feeToggle.isChecked();
  75  | 
  76  |       if (Number(feeValue) === 0) {
  77  | 
  78  |         if (isFeeEnabled) {
  79  |           await feeToggle.click();
  80  |           console.log('Shipping/Handling Fee → Disabled');
  81  |         } else {
  82  |           console.log('Shipping/Handling Fee already disabled');
  83  |         }
  84  | 
  85  |       } else {
  86  | 
  87  |         if (!isFeeEnabled) {
  88  |           await feeToggle.click();
  89  |           console.log('Shipping/Handling Fee → Enabled');
  90  |         }
  91  | 
  92  |         await this.xpath.feeInput.fill(String(feeValue));
  93  |         console.log(`Shipping Fee set: ${feeValue}`);
  94  |       }
  95  | 
  96  |       // =========================
  97  |       // ORDER BASE SHIPPING
  98  |       // =========================
  99  |       if (data.orderBase) {
  100 |         await this.configureOrderBaseShipping(data);
  101 |       }
  102 |     }
  103 | 
  104 |     // =========================
  105 |     // SAVE SETTINGS
  106 |     // =========================
  107 |     await this.xpath.settingsSave.click();
  108 |     console.log('✅ Shipping settings saved');
  109 | 
  110 |     await this.xpath.settingsBack.click();
  111 |     console.log('🔙 Back to settings page');
  112 |   }
  113 | 
  114 |   // =========================
  115 |   // ORDER BASE SHIPPING
  116 |   // =========================
  117 |   async configureOrderBaseShipping(data: TestData) {
  118 |     console.log(
  119 |       `Order Base: ${data.orderBase}, Weight: ${data.weightPerPackage}`
  120 |     );
  121 | 
  122 |     // Add your existing logic here
  123 |   }
  124 | }
```