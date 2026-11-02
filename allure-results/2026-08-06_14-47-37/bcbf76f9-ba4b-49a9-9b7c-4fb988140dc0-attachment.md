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

Locator: locator('//*[@id=\'root\']/div/div[2]/main/div/div/div[3]/div[2]/div[6]/div[2]/div/div[1]/div[3]/div/div[2]/input')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('//*[@id=\'root\']/div/div[2]/main/div/div/div[3]/div[2]/div[6]/div[2]/div/div[1]/div[3]/div/div[2]/input')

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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3ODYwMTE0ODZ9.qlKUyV65HFcl-9NSxEhpeFTSAnK4hFdr__SWOZUPa6Y&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3ODYwMTg2ODZ9.4pkzuCzMAFyUNQFTmgDCm4qMZiXd5hwzN9vf52lzlvkworovfb&action=editor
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
          - generic [ref=e75]: Hi, Lt_Admin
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
            - link "Products" [ref=e97] [cursor=pointer]:
              - /url: /admin/products
            - generic [ref=e98]: /
          - listitem [ref=e99]:
            - generic [ref=e100]: Edit Product
        - generic [ref=e101]:
          - button "Back" [ref=e102] [cursor=pointer]:
            - img [ref=e103]
          - heading "Edit Product" [level=1] [ref=e105]
        - generic [ref=e106]:
          - generic [ref=e110]:
            - generic [ref=e111]:
              - generic [ref=e115]:
                - searchbox "Search Field..." [ref=e116]
                - img [ref=e117]
              - button "Filter Sections 8" [ref=e121] [cursor=pointer]:
                - img [ref=e122]
                - generic [ref=e124]: Filter Sections
                - generic [ref=e125]: "8"
              - button "Expand All" [ref=e126] [cursor=pointer]
            - generic [ref=e127]:
              - button "Duplicate" [ref=e128] [cursor=pointer]:
                - generic [ref=e129]: Duplicate
              - button "Push" [ref=e130] [cursor=pointer]:
                - generic [ref=e131]: Push
              - button "Delete" [ref=e132] [cursor=pointer]:
                - generic [ref=e133]: Delete
              - button "Save" [ref=e134] [cursor=pointer]:
                - generic [ref=e135]: Save
          - generic [ref=e136]:
            - generic [ref=e137]:
              - generic [ref=e138]:
                - generic:
                  - generic:
                    - heading [level=3]
              - generic [ref=e141]:
                - generic [ref=e143]:
                  - checkbox [ref=e147] [cursor=pointer]
                  - generic [ref=e148]:
                    - generic [ref=e150]: Status
                    - paragraph [ref=e151]: Toggle to set product status as Active or Inactive
                - generic [ref=e152]:
                  - button "Dials" [ref=e153] [cursor=pointer]:
                    - img [ref=e154]
                    - generic [ref=e155]: Dials
                  - button "Personalization" [ref=e156] [cursor=pointer]:
                    - img [ref=e157]
                    - generic [ref=e162]: Personalization
                  - button "Variants" [ref=e163] [cursor=pointer]:
                    - img [ref=e164]
                    - generic [ref=e174]: Variants
            - generic [ref=e177] [cursor=pointer]:
              - img [ref=e178]
              - heading "Product Information" [level=3] [ref=e181]
            - generic [ref=e184] [cursor=pointer]:
              - img [ref=e185]
              - heading "Media" [level=3] [ref=e188]
            - generic [ref=e191] [cursor=pointer]:
              - img [ref=e192]
              - heading "Production Settings" [level=3] [ref=e195]
            - generic [ref=e198] [cursor=pointer]:
              - img [ref=e199]
              - heading "Additional Settings" [level=3] [ref=e202]
            - generic [ref=e203]:
              - generic [ref=e205] [cursor=pointer]:
                - img [ref=e206]
                - heading "Pricing" [level=3] [ref=e209]
              - generic [ref=e211]:
                - generic [ref=e212]:
                  - generic [ref=e214]:
                    - generic [ref=e216]: Minimum Price
                    - paragraph [ref=e217]: Enter product minimum price used when item price is lower
                    - spinbutton [active] [ref=e219]: "0"
                  - generic [ref=e221]:
                    - generic [ref=e223]: Price Markup Percent
                    - paragraph [ref=e224]: Enter the price markup percent; the system shows the item price with the added markup during the order process
                    - generic [ref=e226]:
                      - spinbutton [ref=e227]
                      - text: "%"
                  - generic [ref=e229]:
                    - generic [ref=e230]:
                      - generic [ref=e231]: Pricing Options
                      - generic [ref=e232]: "*"
                    - paragraph [ref=e233]: Choose between predefined price codes or flexible product level pricing
                    - generic [ref=e234]:
                      - generic [ref=e236]:
                        - radio "Price Code" [checked] [ref=e237]
                        - text: Price Code
                        - radio "Product Level Pricing" [ref=e238]
                        - text: Product Level Pricing
                      - generic [ref=e240]:
                        - log [ref=e242]
                        - generic [ref=e243]:
                          - generic [ref=e244]:
                            - generic [ref=e245]: Price_AT
                            - combobox [ref=e247]
                          - generic [ref=e248]:
                            - img [ref=e250]
                            - img [ref=e254]
                      - generic [ref=e257]:
                        - table [ref=e259]:
                          - rowgroup [ref=e260]:
                            - row "Min Qty Max Qty Unit Price Unit Type Shipping Weight Shipping Unit Type" [ref=e261]:
                              - columnheader "Min Qty" [ref=e262] [cursor=pointer]
                              - columnheader "Max Qty" [ref=e263] [cursor=pointer]
                              - columnheader "Unit Price" [ref=e264] [cursor=pointer]
                              - columnheader "Unit Type" [ref=e265] [cursor=pointer]
                              - columnheader "Shipping Weight" [ref=e266] [cursor=pointer]
                              - columnheader "Shipping Unit Type" [ref=e267] [cursor=pointer]
                          - rowgroup [ref=e268]:
                            - row "1 10 1.98 Per Piece 0.0000" [ref=e269]:
                              - cell "1" [ref=e270]
                              - cell "10" [ref=e271]
                              - cell "1.98" [ref=e272]
                              - cell "Per Piece" [ref=e273]
                              - cell "0.0000" [ref=e274]
                              - cell [ref=e275]
                            - row "11 20 12.74 Per Piece 0.0000" [ref=e276]:
                              - cell "11" [ref=e277]
                              - cell "20" [ref=e278]
                              - cell "12.74" [ref=e279]
                              - cell "Per Piece" [ref=e280]
                              - cell "0.0000" [ref=e281]
                              - cell [ref=e282]
                            - row "21 30 12.74 Per Piece 0.0000" [ref=e283]:
                              - cell "21" [ref=e284]
                              - cell "30" [ref=e285]
                              - cell "12.74" [ref=e286]
                              - cell "Per Piece" [ref=e287]
                              - cell "0.0000" [ref=e288]
                              - cell [ref=e289]
                            - row "31 40 1.23 Per Piece 0.0000" [ref=e290]:
                              - cell "31" [ref=e291]
                              - cell "40" [ref=e292]
                              - cell "1.23" [ref=e293]
                              - cell "Per Piece" [ref=e294]
                              - cell "0.0000" [ref=e295]
                              - cell [ref=e296]
                            - row "41 50 12.74 Per Piece 0.0000" [ref=e297]:
                              - cell "41" [ref=e298]
                              - cell "50" [ref=e299]
                              - cell "12.74" [ref=e300]
                              - cell "Per Piece" [ref=e301]
                              - cell "0.0000" [ref=e302]
                              - cell [ref=e303]
                        - generic [ref=e305]:
                          - generic [ref=e306]:
                            - generic [ref=e307]:
                              - generic [ref=e308]: "Rows per page:"
                              - combobox [ref=e309]:
                                - option "5" [selected]
                                - option "10"
                                - option "20"
                                - option "50"
                                - option "100"
                            - generic [ref=e310]: 1-5 of 6
                          - generic [ref=e311]:
                            - button "First Page" [disabled] [ref=e312]:
                              - img [ref=e313]
                            - button "Previous Page" [disabled] [ref=e316]:
                              - img [ref=e317]
                            - generic [ref=e319]:
                              - button "1" [ref=e320] [cursor=pointer]
                              - button "2" [ref=e321] [cursor=pointer]
                            - button "Next Page" [ref=e322] [cursor=pointer]:
                              - img [ref=e323]
                            - button "Last Page" [ref=e325] [cursor=pointer]:
                              - img [ref=e326]
                - button "+ Show Advanced" [ref=e329] [cursor=pointer]
            - generic [ref=e332] [cursor=pointer]:
              - img [ref=e333]
              - heading "Add-ons" [level=3] [ref=e336]
            - generic [ref=e339] [cursor=pointer]:
              - img [ref=e340]
              - heading "Custom Attributes" [level=3] [ref=e343]
            - generic [ref=e346] [cursor=pointer]:
              - img [ref=e347]
              - heading "Delivery Options" [level=3] [ref=e350]
  - button "Open Help Chat" [ref=e352] [cursor=pointer]:
    - img [ref=e353]
```

# Test source

```ts
  59  | if (await loader.count()) {
  60  |   await loader.waitFor({
  61  |     state: 'hidden',
  62  |     timeout: 120000
  63  |   });
  64  | }
  65  | 
  66  | // Wait for Save button
  67  | const saveButton = this.page.getByRole('button', { name: /save/i });
  68  | await expect(saveButton).toBeVisible({
  69  |   timeout: 120000
  70  | });
  71  | 
  72  | const statusToggle = this.xpath.productStatus;
  73  | await expect(this.xpath.productStatus).toBeVisible();
  74  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  75  |       console.log('Checkbox selected:', isActive);
  76  | /*
  77  |       if (isActive) {
  78  |         console.log('Product is ACTIVE. Turning OFF...');
  79  |         await statusToggle.click();
  80  | 
  81  |         await this.xpath.productAlertOK.click();
  82  |         await this.page.waitForTimeout(5000);
  83  |       }
  84  |    */
  85  |        if (isActive) {
  86  |   console.log('Product is ACTIVE. Turning OFF...');
  87  | 
  88  |   // Click toggle
  89  |   await statusToggle.click();
  90  | 
  91  |   // Wait for popup/button to appear
  92  |   await this.xpath.productAlertOK.waitFor({
  93  |     state: 'visible',
  94  |     timeout: 10000,
  95  |   });
  96  | 
  97  |   // Confirm action
  98  |   await this.xpath.productAlertOK.click();
  99  | 
  100 |   await this.page.locator('.fixed.inset-0').waitFor({
  101 |   state: 'hidden',
  102 |   timeout: 15000
  103 | });
  104 | 
  105 |   // Wait until product becomes offline/inactive
  106 |   await expect(statusToggle).toHaveAttribute('aria-checked', 'false', {
  107 |     timeout: 15000,
  108 |   });
  109 | 
  110 |   console.log('Product is now OFFLINE');
  111 | }
  112 | 
  113 |       // Pricing section
  114 | await this.xpath.collapseAll.click();
  115 | await this.xpath.prodPricing.click();
  116 | 
  117 | /*
  118 |       const basePriceBox = this.xpath.basePriceTextBoxDynamic;
  119 |       await basePriceBox.click();
  120 |      for (let i = 0; i <= 5; i++) {
  121 |          await this.page.keyboard.press('Backspace');  // your code here
  122 |         }
  123 |     await basePriceBox.fill(String(data.productBasePrice));
  124 | 
  125 |       // Download price
  126 |     const downloadBox = this.xpath.downloadPrice;
  127 |          for (let i = 0; i <= 5; i++) {
  128 |          await this.page.keyboard.press('Backspace');  // your code here
  129 |         }
  130 |     await downloadBox.fill(String(data.downloadPrice));
  131 | */
  132 | const basePriceBox = this.xpath.basePriceTextBoxDynamic;
  133 | 
  134 | await basePriceBox.click();
  135 | 
  136 | await this.page.keyboard.press('Control+Shift+Home');
  137 | await this.page.keyboard.press('Backspace');
  138 |  console.log('Cleared Existing base price');
  139 | await basePriceBox.fill(String(data.productBasePrice));
  140 |  console.log('Product base price is updated');
  141 | // Small stabilization wait
  142 | await this.page.waitForTimeout(1000);
  143 | 
  144 | 
  145 | // Handle popup if it appears again
  146 | if (await this.xpath.productAlertOK.isVisible().catch(() => false)) {
  147 | 
  148 |   await this.xpath.productAlertOK.click();
  149 | 
  150 |   await this.page.locator('.fixed.inset-0').waitFor({
  151 |     state: 'hidden',
  152 |     timeout: 15000
  153 |   });
  154 | }
  155 | 
  156 | 
  157 | // Download price
  158 | const downloadBox = this.xpath.downloadPrice;
> 159 | await expect(downloadBox).toBeVisible({ timeout: 10000 });
      |                           ^ Error: expect(locator).toBeVisible() failed
  160 | await downloadBox.click();
  161 | await this.page.keyboard.press('Control+Shift+Home');
  162 | await this.page.keyboard.press('Backspace');
  163 |  console.log('Cleared Existing download price');
  164 | await downloadBox.fill(String(data.downloadPrice));
  165 |  console.log('Product download price is updated');
  166 |       // Advanced section
  167 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  168 | 
  169 | const taxToggle = this.xpath.taxExemptCheckBox;
  170 | 
  171 | // get current state
  172 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  173 | 
  174 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  175 |   if (!isOn) {
  176 |     await taxToggle.click();
  177 |   }
  178 |   console.log('Tax Exempt set to YES');
  179 | } else {
  180 |   if (isOn) {
  181 |     await taxToggle.click();
  182 |   }
  183 |   console.log('Tax Exempt set to NO');
  184 | }
  185 |       // Save product
  186 |     await this.xpath.productInfoSave.click();
  187 |       console.log('Product Info saved');
  188 | 
  189 |       // Turn product back ON
  190 |       await statusToggle.click();
  191 |      await this.xpath.productAlertOK.click();
  192 | 
  193 |       console.log('Product Alert OK clicked');
  194 | 
  195 |       // Navigate home
  196 |      await this.xpath.adminHomeLink.click();
  197 | 
  198 |       console.log('Product setup completed:', data.productType);
  199 | 
  200 |     } catch (error: any) {
  201 |       console.error('Product Setup Failed:', error.message);
  202 |       throw error;
  203 |     }
  204 |   }
  205 | }
```