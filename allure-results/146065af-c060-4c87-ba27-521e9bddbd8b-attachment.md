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
        - button "Products" [ref=e58] [cursor=pointer]:
          - generic [ref=e59]:
            - img [ref=e60]
            - generic [ref=e64]: Products
          - img [ref=e65]
        - link "Themes" [ref=e68] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMDQ3MzN9.JtGgEYqc3-moWGB-aN3m9Y0XqwpKIV2reKrhhgerrtE&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMTE5MzN9.T71FsYFzHg3D4DEv0l5qAR9dFPqAls3GRy2-apcvUykloikttx&action=editor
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
            - link "Home" [ref=e111] [cursor=pointer]:
              - /url: /admin/home
            - generic [ref=e112]: /
          - listitem [ref=e113]:
            - link "Settings" [ref=e114] [cursor=pointer]:
              - /url: /admin/settings
            - generic [ref=e115]: /
          - listitem [ref=e116]:
            - generic [ref=e117]: Shipping
        - generic [ref=e118]:
          - button "Back" [ref=e119] [cursor=pointer]:
            - img [ref=e120]
          - heading "Shipping" [level=1] [ref=e122]
        - generic [ref=e124]:
          - generic [ref=e128]:
            - searchbox "Search setting..." [ref=e129]
            - img [ref=e130]
          - button "Filter Sections 3" [ref=e134] [cursor=pointer]:
            - img [ref=e135]
            - generic [ref=e137]: Filter Sections
            - generic [ref=e138]: "3"
          - button "Collapse All" [ref=e139] [cursor=pointer]
          - button "Save" [ref=e140] [cursor=pointer]
        - generic [ref=e141]:
          - generic [ref=e142]:
            - generic [ref=e144] [cursor=pointer]:
              - img [ref=e145]
              - heading "Shipping Settings" [level=3] [ref=e148]
            - generic [ref=e151]:
              - paragraph [ref=e153]: Note - Shipping Price Basis is required if Shipping Basis is 'Order' and 'Split Ship'
              - generic [ref=e155]:
                - generic [ref=e156]:
                  - generic [ref=e157]: Shipping Basis
                  - generic [ref=e158]: "*"
                - paragraph [ref=e159]: Select basis for shipping address management and shipping calculation
                - generic [ref=e162]:
                  - log [ref=e164]
                  - generic [ref=e165]:
                    - generic [ref=e166]:
                      - generic [ref=e167]: Order
                      - combobox [ref=e169]
                    - img [ref=e173]
              - generic [ref=e176]:
                - generic [ref=e177]:
                  - generic [ref=e178]: Shipping Price Basis
                  - generic [ref=e179]: "*"
                - paragraph [ref=e180]: Select method for calculating shipping prices
                - generic [ref=e183]:
                  - log [ref=e185]
                  - generic [ref=e186]:
                    - generic [ref=e187]:
                      - generic [ref=e188]: Consolidated
                      - combobox [ref=e190]
                    - img [ref=e194]
              - generic [ref=e198]:
                - generic [ref=e200]: Default Fulfillment Location
                - paragraph [ref=e201]: Select default location for shipping cost calculation and order fulfillment
                - generic [ref=e204]:
                  - log [ref=e206]
                  - generic [ref=e207]:
                    - generic [ref=e208]:
                      - generic [ref=e209]: inventory SFTP
                      - combobox [ref=e211]
                    - img [ref=e215]
              - generic [ref=e219]:
                - generic [ref=e221]: Default Package Weight for Consolidated Shipping
                - paragraph [ref=e222]: Select package weight (1–100 lbs) for consolidated shipping; default is 25 lbs
                - generic [ref=e225]:
                  - log [ref=e227]
                  - generic [ref=e228]:
                    - generic [ref=e229]:
                      - generic [ref=e230]: "47"
                      - combobox [ref=e232]
                    - generic [ref=e233]:
                      - img [ref=e235]
                      - img [ref=e239]
              - generic [ref=e242]:
                - checkbox [checked] [ref=e245] [cursor=pointer]
                - generic [ref=e246]:
                  - generic [ref=e248]: Enable Weight per Package
                  - paragraph [ref=e249]: Enable weight per package to assign a default of 25 lbs per package for all items without an assigned weight
              - generic [ref=e251]:
                - checkbox [ref=e254] [cursor=pointer]
                - generic [ref=e255]:
                  - generic [ref=e257]: Use Order Shipping/Handling Fee
                  - paragraph [ref=e258]: Enable consideration of Order Shipping/Handling Fee
              - generic [ref=e260]:
                - checkbox [ref=e263] [cursor=pointer]
                - generic [ref=e264]:
                  - generic [ref=e266]: Enable Ship to Store Option
                  - paragraph [ref=e267]: Enable display of nearby Ship-to-Store locations during checkout
              - generic [ref=e269]:
                - checkbox [ref=e272] [cursor=pointer]
                - generic [ref=e273]:
                  - generic [ref=e275]: Enable Free Shipping
                  - paragraph [ref=e276]: Enable free shipping based on set criteria
              - generic [ref=e279]:
                - checkbox [ref=e282] [cursor=pointer]
                - generic [ref=e283]:
                  - generic [ref=e285]: Always display Shipping in Checkout
                  - paragraph [ref=e286]: Display shipping address on checkout and related pages for all order types
          - generic [ref=e287]:
            - generic [ref=e289] [cursor=pointer]:
              - img [ref=e290]
              - heading "Custom Shipping Methods" [level=3] [ref=e293]
            - generic [ref=e295]:
              - button "Shipping Method" [ref=e300] [cursor=pointer]:
                - img [ref=e301]
                - generic [ref=e303]: Shipping Method
              - generic [ref=e304]:
                - table [ref=e306]:
                  - rowgroup [ref=e307]:
                    - row "Name Custom Label Lead Time Days Status Action" [ref=e308]:
                      - columnheader "Name" [ref=e309] [cursor=pointer]
                      - columnheader "Custom Label" [ref=e310] [cursor=pointer]
                      - columnheader "Lead Time Days" [ref=e311] [cursor=pointer]
                      - columnheader "Status" [ref=e312] [cursor=pointer]
                      - columnheader "Action" [ref=e313] [cursor=pointer]
                  - rowgroup [ref=e314]:
                    - row "Custom_Ship shipping_AT 0 Active" [ref=e315]:
                      - cell "Custom_Ship" [ref=e316]
                      - cell "shipping_AT" [ref=e317]
                      - cell "0" [ref=e318]
                      - cell "Active" [ref=e319]:
                        - generic [ref=e320]: Active
                      - cell [ref=e321]:
                        - generic [ref=e322]:
                          - button "Edit" [ref=e323] [cursor=pointer]:
                            - img [ref=e324]
                          - button "Delete" [ref=e327] [cursor=pointer]:
                            - img [ref=e328]
                          - button "PriceDetails" [ref=e331] [cursor=pointer]:
                            - img [ref=e332]
                - generic [ref=e336]:
                  - generic [ref=e337]:
                    - generic [ref=e338]:
                      - generic [ref=e339]: "Rows per page:"
                      - combobox [ref=e340]:
                        - option "5"
                        - option "10" [selected]
                        - option "20"
                        - option "50"
                        - option "100"
                    - generic [ref=e341]: 1-1 of 1
                  - generic [ref=e342]:
                    - button "First Page" [disabled] [ref=e343]:
                      - img [ref=e344]
                    - button "Previous Page" [disabled] [ref=e347]:
                      - img [ref=e348]
                    - button "1" [ref=e351] [cursor=pointer]
                    - button "Next Page" [disabled] [ref=e352]:
                      - img [ref=e353]
                    - button "Last Page" [disabled] [ref=e355]:
                      - img [ref=e356]
          - generic [ref=e359]:
            - generic [ref=e361] [cursor=pointer]:
              - img [ref=e362]
              - heading "Carrier Shipping Methods" [level=3] [ref=e365]
            - generic [ref=e368]:
              - generic [ref=e370]:
                - text: "Note: To configure the connection details, navigate to Home / Settings /"
                - button "Integrations." [ref=e371] [cursor=pointer]
              - generic [ref=e372]:
                - button [ref=e373] [cursor=pointer]:
                  - img [ref=e374]
                - generic [ref=e379]: FEDEX
              - generic [ref=e380]:
                - button [ref=e381] [cursor=pointer]:
                  - img [ref=e382]
                - generic [ref=e387]: UPS
  - button "Open Help Chat" [ref=e389] [cursor=pointer]:
    - img [ref=e390]
```

# Test source

```ts
  1   | import { Page, expect } from '@playwright/test';
  2   | 
  3   | export class ShippingSettingsPage {
  4   |   constructor(private page: Page, private xpath: any) {}
  5   | 
  6   |   // =========================
  7   |   // MAIN METHOD
  8   |   // =========================
  9   |   async configureShippingSettings(data: {
  10  |     weightPerPackage: string;
  11  |     weightType: string;
  12  |     userOrderShippingHandlingFee: number;
  13  |     orderBase: string;
  14  |     orderType: string;
  15  |     testData?: any;
  16  |   }) {
  17  | 
  18  |     // =========================
  19  |     // NAVIGATE TO SHIPPING TAB
  20  |     // =========================
  21  |     await this.xpath.shippingSettings.click();
  22  |     console.log('🚚 Navigated to Shipping Settings');
  23  | 
  24  |     // =========================
  25  |     // WEIGHT PER PACKAGE TOGGLE
  26  |     // =========================
  27  |     const weightToggle = this.xpath.enableWeightPackage;
  28  | 
  29  |     const isSelected = await weightToggle.isChecked();
  30  |     const weightValue = data.weightPerPackage?.trim();
  31  | 
  32  |     if (isSelected && weightValue.toLowerCase() === 'uncheck') {
  33  |       await weightToggle.click();
  34  |       console.log('Weight per Package → OFF');
  35  |     } else if (!isSelected && weightValue.toLowerCase() !== 'uncheck') {
  36  |       await weightToggle.click();
  37  |       console.log('Weight per Package → ON');
  38  |     } else {
  39  |       console.log('No change for Weight per Package');
  40  |     }
  41  | 
  42  |     // =========================
  43  |     // WEIGHT TYPE (KGS / LBS)
  44  |     // =========================
  45  |     if (data.weightType === 'KGS' || data.weightType === 'LBS') {
  46  | 
  47  |       if (data.weightType === 'LBS') {
  48  |         await this.xpath.upsDropdown.click();
  49  | 
  50  |         await this.xpath.upsShippingSelectBox.click();
  51  |         console.log('UPS Shipping configured (LBS)');
  52  |       }
  53  | 
  54  |       if (data.weightType === 'KGS') {
  55  |         await this.xpath.uspsDropdown.click();
  56  | 
  57  |         await this.xpath.uspsShippingSelectBox.click();
  58  |         console.log('USPS Shipping configured (KGS)');
  59  |       }
  60  |     }
  61  | if (data.weightType === '--Select--') {
  62  | 
  63  |   // =========================
  64  |   // USPS SELECTION
  65  |   // =========================
> 66  |   await this.xpath.uspsDropdown.click();
      |                                 ^ Error: locator.click: Test timeout of 30000ms exceeded.
  67  | 
  68  |   const uspsPriority = this.xpath.uspsPrioritySelectBox;
  69  |   const isUspsSelected = await uspsPriority.isChecked();
  70  | 
  71  |   if (isUspsSelected) {
  72  |     await this.xpath.uspsShippingSelectBox.click();
  73  |     console.log('USPS shipping option toggled OFF');
  74  |   } else {
  75  |     console.log('USPS already in desired state');
  76  |   }
  77  | 
  78  |   // =========================
  79  |   // UPS SELECTION
  80  |   // =========================
  81  |   await this.xpath.upsDropdown.click();
  82  | 
  83  |   const upsNextDay = this.xpath.upsNextDaySelectBox;
  84  |   const isUpsSelected = await upsNextDay.isChecked();
  85  | 
  86  |   if (isUpsSelected) {
  87  |     await this.xpath.upsShippingSelectBox.click();
  88  |     console.log('UPS shipping option toggled OFF');
  89  |   } else {
  90  |     console.log('UPS already in desired state');
  91  |   }
  92  | }
  93  |     // =========================
  94  |     // SHIPPING / HANDLING FEE
  95  |     // =========================
  96  |     const feeToggle = this.xpath.orderShippingHandlingFee;
  97  |     const feeValue = data.userOrderShippingHandlingFee;
  98  | 
  99  |     const isFeeEnabled = await feeToggle.isChecked();
  100 | 
  101 |    if (Number(feeValue) === 0) {
  102 | 
  103 |       if (isFeeEnabled) {
  104 |         await feeToggle.click();
  105 |         console.log('Shipping/Handling Fee → Disabled');
  106 |       } else {
  107 |         console.log('Shipping/Handling Fee already disabled');
  108 |       }
  109 | 
  110 |     } else {
  111 | 
  112 |       if (!isFeeEnabled) {
  113 |         await feeToggle.click();
  114 |         console.log('Shipping/Handling Fee → Enabled');
  115 |       }
  116 | 
  117 |       await this.xpath.feeInput.fill('');
  118 |       await this.xpath.feeInput.type(feeValue);
  119 | 
  120 |       console.log(`Shipping Fee set: ${feeValue}`);
  121 |     }
  122 | 
  123 |     // =========================
  124 |     // ORDER BASE SHIPPING
  125 |     // =========================
  126 |     if (data.orderBase) {
  127 |       await this.configureOrderBaseShipping(
  128 |         data.orderBase,
  129 |         data.testData,
  130 |         data.weightPerPackage
  131 |       );
  132 |     }
  133 | 
  134 |     // =========================
  135 |     // SAVE SETTINGS
  136 |     // =========================
  137 |     await this.xpath.settingsSave.click();
  138 |     console.log('✅ Shipping settings saved');
  139 | 
  140 |     await this.xpath.settingsBack.click();
  141 |     console.log('🔙 Back to settings page');
  142 |   }
  143 | 
  144 |   // =========================
  145 |   // ORDER BASE SHIPPING (placeholder)
  146 |   // =========================
  147 |   async configureOrderBaseShipping(orderBase: string, testData: any, weight: string) {
  148 |     console.log(`Order Base: ${orderBase}, Weight: ${weight}`);
  149 |     // Add your existing logic here
  150 |   }
  151 | }
```