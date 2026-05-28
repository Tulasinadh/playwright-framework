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
Error: locator.click: Error: strict mode violation: locator('//a[normalize-space()=\'Settings\']') resolved to 2 elements:
    1) <a href="/admin/settings" class="flex items-start py-2 px-4 text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-bold ">…</a> aka getByRole('navigation').getByRole('link', { name: 'Settings' })
    2) <a href="/admin/settings" class="text-blue-600 hover:text-blue-800 hover:underline truncate">Settings</a> aka getByRole('list').getByRole('link', { name: 'Settings' })

Call log:
  - waiting for locator('//a[normalize-space()=\'Settings\']')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - button [ref=e7] [cursor=pointer]:
      - img [ref=e8]
    - navigation [ref=e9]:
      - generic [ref=e10]:
        - link [ref=e12] [cursor=pointer]:
          - /url: /admin
          - img [ref=e13]
        - link [ref=e17] [cursor=pointer]:
          - /url: /admin/settings
          - img [ref=e18]
        - button [ref=e23] [cursor=pointer]:
          - img [ref=e25]
        - button [ref=e31] [cursor=pointer]:
          - img [ref=e33]
        - button [ref=e40] [cursor=pointer]:
          - img [ref=e42]
        - button [ref=e45] [cursor=pointer]:
          - img [ref=e47]
        - link [ref=e52] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMTExMTl9.bA5gw1oNpjXcl3F4iIhxG5dv_wo7aUynotgy6zm4lX4&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMTgzMTl9.DUwxVIjF2JbeSKu_p3PxB_73Bq69KFQEe3E-iA7ogEMwbdsgks&action=editor
          - img [ref=e53]
    - button "Show more" [ref=e60] [cursor=pointer]:
      - img [ref=e61]
  - generic [ref=e64]:
    - banner [ref=e65]:
      - generic [ref=e67]:
        - generic [ref=e68]:
          - generic [ref=e70]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e71]
          - generic [ref=e73]: ACGen5_LT
        - generic [ref=e74]:
          - generic [ref=e75]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e76] [cursor=pointer]:
            - img [ref=e77]
          - button "Open user menu" [ref=e83] [cursor=pointer]:
            - generic [ref=e84]: Open user menu
            - img [ref=e85]
    - main [ref=e88]:
      - generic [ref=e90]:
        - list [ref=e92]:
          - listitem [ref=e93]:
            - link "Home" [ref=e94] [cursor=pointer]:
              - /url: /admin/home
            - generic [ref=e95]: /
          - listitem [ref=e96]:
            - link "Settings" [ref=e97] [cursor=pointer]:
              - /url: /admin/settings
            - generic [ref=e98]: /
          - listitem [ref=e99]:
            - generic [ref=e100]: Shipping
        - generic [ref=e101]:
          - button "Back" [ref=e102] [cursor=pointer]:
            - img [ref=e103]
          - heading "Shipping" [level=1] [ref=e105]
        - generic [ref=e107]:
          - generic [ref=e111]:
            - searchbox "Search setting..." [ref=e112]
            - img [ref=e113]
          - button "Filter Sections 3" [ref=e117] [cursor=pointer]:
            - img [ref=e118]
            - generic [ref=e120]: Filter Sections
            - generic [ref=e121]: "3"
          - button "Collapse All" [ref=e122] [cursor=pointer]
          - button "Save" [active] [ref=e123] [cursor=pointer]
        - generic [ref=e124]:
          - generic [ref=e125]:
            - generic [ref=e127] [cursor=pointer]:
              - img [ref=e128]
              - heading "Shipping Settings" [level=3] [ref=e131]
            - generic [ref=e134]:
              - paragraph [ref=e136]: Note - Shipping Price Basis is required if Shipping Basis is 'Order' and 'Split Ship'
              - generic [ref=e138]:
                - generic [ref=e139]:
                  - generic [ref=e140]: Shipping Basis
                  - generic [ref=e141]: "*"
                - paragraph [ref=e142]: Select basis for shipping address management and shipping calculation
                - generic [ref=e145]:
                  - log [ref=e147]
                  - generic [ref=e148]:
                    - generic [ref=e149]:
                      - generic [ref=e150]: Order
                      - combobox [ref=e152]
                    - img [ref=e156]
              - generic [ref=e159]:
                - generic [ref=e160]:
                  - generic [ref=e161]: Shipping Price Basis
                  - generic [ref=e162]: "*"
                - paragraph [ref=e163]: Select method for calculating shipping prices
                - generic [ref=e166]:
                  - log [ref=e168]
                  - generic [ref=e169]:
                    - generic [ref=e170]:
                      - generic [ref=e171]: Consolidated
                      - combobox [ref=e173]
                    - img [ref=e177]
              - generic [ref=e181]:
                - generic [ref=e183]: Default Fulfillment Location
                - paragraph [ref=e184]: Select default location for shipping cost calculation and order fulfillment
                - generic [ref=e187]:
                  - log [ref=e189]
                  - generic [ref=e190]:
                    - generic [ref=e191]:
                      - generic [ref=e192]: inventory SFTP
                      - combobox [ref=e194]
                    - img [ref=e198]
              - generic [ref=e202]:
                - generic [ref=e204]: Default Package Weight for Consolidated Shipping
                - paragraph [ref=e205]: Select package weight (1–100 lbs) for consolidated shipping; default is 25 lbs
                - generic [ref=e208]:
                  - log [ref=e210]
                  - generic [ref=e211]:
                    - generic [ref=e212]:
                      - generic [ref=e213]: "47"
                      - combobox [ref=e215]
                    - generic [ref=e216]:
                      - img [ref=e218]
                      - img [ref=e222]
              - generic [ref=e225]:
                - checkbox [checked] [ref=e228] [cursor=pointer]
                - generic [ref=e229]:
                  - generic [ref=e231]: Enable Weight per Package
                  - paragraph [ref=e232]: Enable weight per package to assign a default of 25 lbs per package for all items without an assigned weight
              - generic [ref=e234]:
                - checkbox [checked] [ref=e237] [cursor=pointer]
                - generic [ref=e238]:
                  - generic [ref=e240]: Use Order Shipping/Handling Fee
                  - paragraph [ref=e241]: Enable consideration of Order Shipping/Handling Fee
              - generic [ref=e244]:
                - generic [ref=e246]: Enter Order Shipping/Handling Fee
                - paragraph [ref=e247]: Enter Shipping/Handling Fee amount to apply during checkout
                - spinbutton [ref=e249]: "2.25"
              - generic [ref=e251]:
                - checkbox [ref=e254] [cursor=pointer]
                - generic [ref=e255]:
                  - generic [ref=e257]: Enable Ship to Store Option
                  - paragraph [ref=e258]: Enable display of nearby Ship-to-Store locations during checkout
              - generic [ref=e260]:
                - checkbox [ref=e263] [cursor=pointer]
                - generic [ref=e264]:
                  - generic [ref=e266]: Enable Free Shipping
                  - paragraph [ref=e267]: Enable free shipping based on set criteria
              - generic [ref=e270]:
                - checkbox [ref=e273] [cursor=pointer]
                - generic [ref=e274]:
                  - generic [ref=e276]: Always display Shipping in Checkout
                  - paragraph [ref=e277]: Display shipping address on checkout and related pages for all order types
          - generic [ref=e278]:
            - generic [ref=e280] [cursor=pointer]:
              - img [ref=e281]
              - heading "Custom Shipping Methods" [level=3] [ref=e284]
            - generic [ref=e286]:
              - button "Shipping Method" [ref=e291] [cursor=pointer]:
                - img [ref=e292]
                - generic [ref=e294]: Shipping Method
              - generic [ref=e295]:
                - table [ref=e297]:
                  - rowgroup [ref=e298]:
                    - row "Name Custom Label Lead Time Days Status Action" [ref=e299]:
                      - columnheader "Name" [ref=e300] [cursor=pointer]
                      - columnheader "Custom Label" [ref=e301] [cursor=pointer]
                      - columnheader "Lead Time Days" [ref=e302] [cursor=pointer]
                      - columnheader "Status" [ref=e303] [cursor=pointer]
                      - columnheader "Action" [ref=e304] [cursor=pointer]
                  - rowgroup [ref=e305]:
                    - row "Custom_Ship shipping_AT 0 Active" [ref=e306]:
                      - cell "Custom_Ship" [ref=e307]
                      - cell "shipping_AT" [ref=e308]
                      - cell "0" [ref=e309]
                      - cell "Active" [ref=e310]:
                        - generic [ref=e311]: Active
                      - cell [ref=e312]:
                        - generic [ref=e313]:
                          - button "Edit" [ref=e314] [cursor=pointer]:
                            - img [ref=e315]
                          - button "Delete" [ref=e318] [cursor=pointer]:
                            - img [ref=e319]
                          - button "PriceDetails" [ref=e322] [cursor=pointer]:
                            - img [ref=e323]
                - generic [ref=e327]:
                  - generic [ref=e328]:
                    - generic [ref=e329]:
                      - generic [ref=e330]: "Rows per page:"
                      - combobox [ref=e331]:
                        - option "5"
                        - option "10" [selected]
                        - option "20"
                        - option "50"
                        - option "100"
                    - generic [ref=e332]: 1-1 of 1
                  - generic [ref=e333]:
                    - button "First Page" [disabled] [ref=e334]:
                      - img [ref=e335]
                    - button "Previous Page" [disabled] [ref=e338]:
                      - img [ref=e339]
                    - button "1" [ref=e342] [cursor=pointer]
                    - button "Next Page" [disabled] [ref=e343]:
                      - img [ref=e344]
                    - button "Last Page" [disabled] [ref=e346]:
                      - img [ref=e347]
          - generic [ref=e350]:
            - generic [ref=e352] [cursor=pointer]:
              - img [ref=e353]
              - heading "Carrier Shipping Methods" [level=3] [ref=e356]
            - generic [ref=e359]:
              - generic [ref=e361]:
                - text: "Note: To configure the connection details, navigate to Home / Settings /"
                - button "Integrations." [ref=e362] [cursor=pointer]
              - generic [ref=e363]:
                - button [ref=e364] [cursor=pointer]:
                  - img [ref=e365]
                - generic [ref=e370]: FEDEX
              - generic [ref=e371]:
                - button [ref=e372] [cursor=pointer]:
                  - img [ref=e373]
                - generic [ref=e378]: UPS
  - button "Open Help Chat" [ref=e380] [cursor=pointer]:
    - img [ref=e381]
```

# Test source

```ts
  38  |     // =========================
  39  |     // WEIGHT TYPE (KGS / LBS)
  40  |     // =========================
  41  |     if (data.weightType === 'KGS' || data.weightType === 'LBS') {
  42  | 
  43  |       // Ensure checkbox enabled
  44  |       const isWeightEnabled = await weightCheckbox.isChecked();
  45  |       if (!isWeightEnabled) {
  46  |         await weightCheckbox.click();
  47  |       }
  48  | 
  49  |       // ---- LBS → UPS ----
  50  |       if (data.weightType === 'LBS') {
  51  |         await this.xpath.upsDropdown.click();
  52  | 
  53  |         const upsOption = this.xpath.upsNextDaySelectBox;
  54  |         await upsOption.waitFor();
  55  | 
  56  |         if (await upsOption.isChecked()) {
  57  |           await this.xpath.upsShippingSelectBox.click();
  58  |         } else {
  59  |           await this.xpath.upsShippingSelectBox.click();
  60  |         }
  61  | 
  62  |         console.log('UPS Shipping configured (LBS)');
  63  |       }
  64  | 
  65  |       // ---- KGS → USPS ----
  66  |       if (data.weightType === 'KGS') {
  67  |         await this.xpath.uspsDropdown.click();
  68  | 
  69  |         const uspsOption = this.xpath.uspsPrioritySelectBox;
  70  |         await uspsOption.waitFor();
  71  | 
  72  |         if (await uspsOption.isChecked()) {
  73  |           await this.xpath.uspsShippingSelectBox.click();
  74  |         } else {
  75  |           await this.xpath.uspsShippingSelectBox.click();
  76  |         }
  77  | 
  78  |         console.log('USPS Shipping configured (KGS)');
  79  |       }
  80  |     }
  81  | 
  82  |     // =========================
  83  |     // SHIPPING / HANDLING FEE
  84  |     // =========================
  85  |     const feeToggle = this.xpath.orderShippingHandlingFee;
  86  |     await feeToggle.waitFor();
  87  | 
  88  |     const feeValue = data.userOrderShippingHandlingFee;
  89  |     const isFeeEnabled = await feeToggle.isChecked();
  90  | 
  91  |     if (Number(feeValue) === 0) {
  92  | 
  93  |       if (isFeeEnabled) {
  94  |         await feeToggle.click();
  95  |         console.log('Order Shipping/Handling Fee → DISABLED');
  96  |       } else {
  97  |         console.log('Order Shipping/Handling Fee already DISABLED');
  98  |       }
  99  | 
  100 |     } else {
  101 | 
  102 |       if (!isFeeEnabled) {
  103 |         await feeToggle.click();
  104 |         console.log('Order Shipping/Handling Fee → ENABLED');
  105 |       }
  106 | const feeInput = this.xpath.feeEnterTextBox;
  107 | 
  108 | await feeInput.waitFor({ state: 'visible' });
  109 | 
  110 | try {
  111 |   await feeInput.fill(String(feeValue)); // ✅ first try
  112 | } catch {
  113 |   // fallback if UI blocks fill
  114 |   await feeInput.click({ clickCount: 5 });
  115 |   await feeInput.press('Backspace');
  116 |   await feeInput.type(String(feeValue));
  117 | }
  118 | 
  119 |       console.log(`Shipping/Handling Fee set to: ${feeValue}`);
  120 |     }
  121 | 
  122 |     // =========================
  123 |     // ORDER BASE SHIPPING
  124 |     // =========================
  125 |     if (data.orderBase) {
  126 |       await this.configureOrderBaseShipping(data);
  127 |     }
  128 | 
  129 |     // =========================
  130 |     // SAVE
  131 |     // =========================
  132 |     await this.xpath.settingsSave.click();
  133 |     console.log('✅ Shipping settings saved');
  134 | 
  135 |     // wait for save completion
  136 |     await this.page.waitForLoadState('networkidle');
  137 | 
> 138 |     await this.xpath.settingsBack.click();
      |                                   ^ Error: locator.click: Error: strict mode violation: locator('//a[normalize-space()=\'Settings\']') resolved to 2 elements:
  139 |     console.log('🔙 Navigated back to settings page');
  140 |   }
  141 | 
  142 |   // =========================
  143 |   // ORDER BASE SHIPPING (HOOK)
  144 |   // =========================
  145 |   async configureOrderBaseShipping(data: ShippingSettingsData) {
  146 |     console.log(
  147 |       `Order Base: ${data.orderBase}, Weight: ${data.weightPerPackage}`
  148 |     );
  149 | 
  150 |     // 👉 Plug your existing logic here if needed
  151 |   }
  152 | }
```