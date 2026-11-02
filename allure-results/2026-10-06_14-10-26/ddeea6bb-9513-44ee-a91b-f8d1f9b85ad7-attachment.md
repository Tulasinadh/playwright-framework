# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:22:5

# Error details

```
Test timeout of 500000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 500000ms exceeded.
Call log:
  - waiting for locator('xpath=(//div[@class=\'css-19bb58m\'])[1]')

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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3OTEyNzk2NDd9.h092gcLOaKnAm4vcdqQsUbDDGffd1EWm1APgbA8DTDo&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3OTEyODY4NDd9.O8_NOHXNigS7kLVffewETnqUsz3gLVvux-6gJq0aSlwtrlkywq&action=editor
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
          - button "Switch to dark mode" [ref=e82] [cursor=pointer]:
            - img [ref=e83]
          - button "Open user menu" [ref=e86] [cursor=pointer]:
            - generic [ref=e87]: Open user menu
            - img [ref=e88]
    - main [ref=e91]:
      - generic [ref=e93]:
        - list [ref=e95]:
          - listitem [ref=e96]:
            - link "Home" [ref=e97] [cursor=pointer]:
              - /url: /admin/home
            - generic [ref=e98]: /
          - listitem [ref=e99]:
            - link "Settings" [ref=e100] [cursor=pointer]:
              - /url: /admin/settings
            - generic [ref=e101]: /
          - listitem [ref=e102]:
            - generic [ref=e103]: General Settings
        - generic [ref=e104]:
          - button "Back" [ref=e105] [cursor=pointer]:
            - img [ref=e106]
          - heading "General Settings" [level=1] [ref=e108]
        - generic [ref=e109]:
          - generic [ref=e111]:
            - generic [ref=e115]:
              - searchbox "Search settings..." [ref=e116]
              - img [ref=e117]
            - button "Filter Sections 11" [ref=e121] [cursor=pointer]:
              - img [ref=e122]
              - generic [ref=e124]: Filter Sections
              - generic [ref=e125]: "11"
            - button "Collapse All" [ref=e126] [cursor=pointer]
            - button "Save" [ref=e127] [cursor=pointer]
          - generic [ref=e128]:
            - generic [ref=e132] [cursor=pointer]:
              - img [ref=e133]
              - heading "General" [level=3] [ref=e136]
            - generic [ref=e140] [cursor=pointer]:
              - img [ref=e141]
              - heading "Assets" [level=3] [ref=e144]
            - generic [ref=e148] [cursor=pointer]:
              - img [ref=e149]
              - heading "Lists" [level=3] [ref=e152]
            - generic [ref=e156] [cursor=pointer]:
              - img [ref=e157]
              - heading "Order Management" [level=3] [ref=e160]
            - generic [ref=e164] [cursor=pointer]:
              - img [ref=e165]
              - heading "Approvals" [level=3] [ref=e168]
            - generic [ref=e172] [cursor=pointer]:
              - img [ref=e173]
              - heading "Security" [level=3] [ref=e176]
            - generic [ref=e180] [cursor=pointer]:
              - img [ref=e181]
              - heading "Products" [level=3] [ref=e184]
            - generic [ref=e188] [cursor=pointer]:
              - img [ref=e189]
              - heading "POD" [level=3] [ref=e192]
            - generic [ref=e196] [cursor=pointer]:
              - img [ref=e197]
              - heading "Data Retention" [level=3] [ref=e200]
            - generic [ref=e202]:
              - generic [ref=e204] [cursor=pointer]:
                - img [ref=e205]
                - heading "Accounting" [level=3] [ref=e208]
              - generic [ref=e210]:
                - generic [ref=e211]:
                  - generic [ref=e213]:
                    - checkbox [ref=e216] [cursor=pointer]
                    - generic [ref=e217]:
                      - generic [ref=e219]: Shipping is Taxable
                      - paragraph [ref=e220]: Apply tax to shipping charges during order processing
                  - generic [ref=e222]:
                    - checkbox [checked] [ref=e225] [cursor=pointer]
                    - generic [ref=e226]:
                      - generic [ref=e228]: Postage is Taxable
                      - paragraph [ref=e229]: Apply tax to postage charges during order processing
                  - generic [ref=e231]:
                    - generic [ref=e233]: Currency Decimals
                    - paragraph [ref=e234]: Select number of decimal places for displaying currency values
                    - generic [ref=e237]:
                      - log [ref=e239]
                      - generic [ref=e240]:
                        - generic [ref=e241]:
                          - generic [ref=e242]: "2"
                          - combobox [ref=e243]
                        - img [ref=e246]
                  - generic [ref=e249]:
                    - generic [ref=e251]: Weight Decimals
                    - paragraph [ref=e252]: Select number of decimal places for displaying weight values
                    - generic [ref=e255]:
                      - log [ref=e257]
                      - generic [ref=e258]:
                        - generic [ref=e259]:
                          - generic [ref=e260]: "4"
                          - combobox [ref=e261]
                        - img [ref=e264]
                  - generic [ref=e267]:
                    - generic [ref=e269]: Order Amount Decimals
                    - paragraph [ref=e270]: Select number of decimal places for displaying order amounts
                    - generic [ref=e273]:
                      - log [ref=e275]
                      - generic [ref=e276]:
                        - generic [ref=e277]:
                          - generic [ref=e278]: "2"
                          - combobox [ref=e279]
                        - img [ref=e282]
                - separator [ref=e285]
                - generic [ref=e287]:
                  - generic [ref=e289]:
                    - checkbox [checked] [ref=e292] [cursor=pointer]
                    - generic [ref=e293]:
                      - generic [ref=e295]: Enable Calculate Tax
                      - paragraph [ref=e296]: Calculate order tax using the users billing address
                  - generic [ref=e297]:
                    - generic [ref=e299]:
                      - checkbox [ref=e302] [cursor=pointer]
                      - generic [ref=e303]:
                        - generic [ref=e305]: Enable Tax based on Shipping Address
                        - paragraph [ref=e306]: Calculate order tax using users shipping address instead of billing address
                    - generic [ref=e308]:
                      - generic [ref=e310]: Tax Provider
                      - paragraph [ref=e311]: Select the provider used for tax calculation during orders
                      - generic [ref=e314]:
                        - log [ref=e316]
                        - generic [ref=e317]:
                          - generic [ref=e318]:
                            - generic [ref=e319]: Custom Tax
                            - combobox [ref=e321]
                          - img [ref=e324]
                    - generic [ref=e327]:
                      - text: "Note: To configure the connection details, navigate to Home / Settings /"
                      - button "Integrations." [ref=e328] [cursor=pointer]
                  - generic [ref=e330]:
                    - checkbox [checked] [ref=e333] [cursor=pointer]
                    - generic [ref=e334]:
                      - generic [ref=e336]: Enable Promotions Discounts
                      - paragraph [ref=e337]: Apply promotions and discounts to order subtotal during processing
                  - generic [ref=e338]:
                    - generic [ref=e340]:
                      - checkbox [ref=e343] [cursor=pointer]
                      - generic [ref=e344]:
                        - generic [ref=e346]: Enable Multiple Promo Codes
                        - paragraph [ref=e347]: Allow customers to use multiple promotional codes on a single order
                    - generic [ref=e349]:
                      - checkbox [ref=e352] [cursor=pointer]
                      - generic [ref=e353]:
                        - generic [ref=e355]: Enable Promotions on Order Total
                        - paragraph [ref=e356]: Apply promotions to total order amount, including all charges and tax
                  - generic [ref=e358]:
                    - checkbox [ref=e361] [cursor=pointer]
                    - generic [ref=e362]:
                      - generic [ref=e364]: Hide Pricing
                      - paragraph [ref=e365]: Hide pricing details during order processing and in order view
                  - generic [ref=e367]:
                    - checkbox [ref=e370] [cursor=pointer]
                    - generic [ref=e371]:
                      - generic [ref=e373]: Hide Available Fund Balance
                      - paragraph [ref=e374]: Hide available fund balance after selecting coop fund at checkout
                  - generic [ref=e376]:
                    - checkbox [ref=e379] [cursor=pointer]
                    - generic [ref=e380]:
                      - generic [ref=e382]: Enable NonProfit Authorization (NPA) Option
                      - paragraph [ref=e383]: Enable NPA member options and postage settings for the store
                  - generic [ref=e385]:
                    - generic [ref=e387]: Show Amounts as
                    - paragraph [ref=e388]: Select display format for amounts across the store
                    - generic [ref=e391]:
                      - log [ref=e393]
                      - generic [ref=e394]:
                        - generic [ref=e395]:
                          - generic [ref=e396]: Select display type
                          - combobox [ref=e398]
                        - img [ref=e401]
                - button "- Hide Advanced" [active] [ref=e403] [cursor=pointer]
            - generic [ref=e407] [cursor=pointer]:
              - img [ref=e408]
              - heading "Integration" [level=3] [ref=e411]
  - button "Open Help Chat" [ref=e413] [cursor=pointer]:
    - img [ref=e414]
```

# Test source

```ts
  1   | import { Page,expect } from '@playwright/test';
  2   | import { Xpath } from '../Utilities/Xpath';
  3   | import { TestData } from '../Admin/Admin_types';
  4   | 
  5   | export class GeneralSettingsPage {
  6   |   private xpath: Xpath;
  7   | 
  8   |   constructor(private page: Page) {
  9   |     this.xpath = new Xpath(page);
  10  |   }
  11  | 
  12  |   // =========================
  13  |   // MAIN ENTRY METHOD
  14  |   // =========================
  15  |   async applyDecimalValueSetting(data: TestData) {
  16  | 
  17  |     await this.navigateToGeneralSettings();
  18  |     await this.openAccountingTab();
  19  | 
  20  |     await this.configureTax(data.calculateTaxCondition);
  21  |     await this.configureDecimals(data);
  22  | 
  23  |     await this.setShippingTaxable(data.isShippingTaxable);
  24  |     await this.setPromotions(data.enablePromotionsOrDiscounts);
  25  | 
  26  |     await this.openOrderManagementrTab();
  27  |     await this.setZeroAmountOrder(data.enableZeroAmountOrder);
  28  | 
  29  |     await this.saveSettings();
  30  |   }
  31  | 
  32  |   // =========================
  33  |   // NAVIGATION
  34  |   // =========================
  35  |   async navigateToGeneralSettings() {
  36  |     await this.xpath.settings.click();
  37  |     await this.xpath.generalSettings.click();
  38  |     await this.xpath.collapseAll.click();
  39  |   }
  40  | 
  41  |   async openAccountingTab() {
  42  |     await this.xpath.settingAccounting.click();
  43  |     await this.page.click("button:has-text('+ Show Advanced')");
  44  |   }
  45  | 
  46  |   async openOrderManagementrTab() {
  47  |     await this.xpath.settingOrderManagement.click();
  48  |     await this.page.click("button:has-text('+ Show Advanced')");
  49  |   }
  50  | 
  51  |   // =========================
  52  |   // TAX CONFIGURATION
  53  |   // =========================
  54  |   async configureTax(condition?: string) {
  55  | 
  56  |     if (!condition) {
  57  |       console.warn('⚠️ calculateTaxCondition missing, skipping tax configuration');
  58  |       return;
  59  |     }
  60  | 
  61  |     const [providerRaw, flagRaw] = condition.split('_');
  62  |     const provider = providerRaw.replace(/\s+/g, ' ').trim();
  63  |     const flag = flagRaw?.trim();
  64  | 
  65  |     const isTaxChecked = await this.xpath.taxEnabled.isChecked();
  66  | 
  67  |     if (!isTaxChecked) {
  68  |       await this.xpath.taxEnabled.click();
  69  |       console.log('Tax is Enabled');
  70  |     }
  71  | 
> 72  |     const selectedProvider = (await this.xpath.selectedTaxProvider.innerText())
      |                                                                    ^ Error: locator.innerText: Test timeout of 500000ms exceeded.
  73  |       .replace(/\s+/g, ' ')
  74  |       .trim();
  75  | 
  76  |     if (selectedProvider.toLowerCase() !== provider.toLowerCase()) {
  77  | 
  78  |       await this.xpath.taxProviderDropDown.click();
  79  | 
  80  |       const listText = await this.xpath.taxProviderList.allTextContents();
  81  | 
  82  |       for (let i = 0; i < listText.length; i++) {
  83  |         if (listText[i].trim().toLowerCase() === provider.toLowerCase()) {
  84  | 
  85  |           await this.page.keyboard.press('Home');
  86  | 
  87  |           for (let j = 0; j < i; j++) {
  88  |             await this.page.keyboard.press('ArrowDown');
  89  |           }
  90  | 
  91  |           await this.page.keyboard.press('Enter');
  92  |           break;
  93  |         }
  94  |       }
  95  | 
  96  |       console.log(`Tax Provider changed to: ${provider}`);
  97  |     } else {
  98  |       console.log(`Tax Provider already selected: ${provider}`);
  99  |     }
  100 | 
  101 |     const isCheckedAfter = await this.xpath.taxEnabled.isChecked();
  102 | 
  103 |     if (flag === 'ON' && !isCheckedAfter) {
  104 |       await this.xpath.taxEnabled.click();
  105 |       console.log('Calculate Tax is ON');
  106 |     }
  107 | 
  108 |     if (flag === 'OFF' && isCheckedAfter) {
  109 |       await this.xpath.taxEnabled.click();
  110 |       console.log('Calculate Tax is OFF');
  111 |     }
  112 |   }
  113 | 
  114 |   // =========================
  115 |   // DECIMAL SETTINGS
  116 |   // =========================
  117 |   async configureDecimals(data: TestData) {
  118 |     await this.setDropdown(this.xpath.currencyDecimalDropdown, data.decimalValue);
  119 |     await this.setDropdown(this.xpath.weightDecimalDropdown, data.weightDecimalValue);
  120 |     await this.setDropdown(this.xpath.orderAmountDecimal, data.orderAmountValue);
  121 |   }
  122 | 
  123 |   async setDropdown(locator: any, value: number) {
  124 |     await locator.click();
  125 |     await this.page.keyboard.press('Home');
  126 | 
  127 |     for (let i = 0; i < value - 2; i++) {
  128 |       await this.page.keyboard.press('ArrowDown');
  129 |     }
  130 | 
  131 |     await this.page.keyboard.press('Enter');
  132 |   }
  133 | 
  134 |   // =========================
  135 |   // SHIPPING TAXABLE
  136 |   // =========================
  137 |   async setShippingTaxable(value: 'YES' | 'NO') {
  138 |     const slider = this.xpath.shippingIsTaxable;
  139 | 
  140 |     const currentState = await slider.evaluate(el =>
  141 |       el.getAttribute('aria-checked') ||
  142 |       el.getAttribute('data-state') ||
  143 |       el.className
  144 |     );
  145 | 
  146 |     const isEnabled =
  147 |       currentState?.includes('true') ||
  148 |       currentState?.includes('active') ||
  149 |       currentState?.includes('on') ||
  150 |       currentState?.includes('checked');
  151 | 
  152 |     const shouldEnable = value === 'YES';
  153 | 
  154 |     if (shouldEnable !== isEnabled) {
  155 |       await slider.click();
  156 |       console.log(shouldEnable ? '🚚 Shipping ENABLED' : '🚫 Shipping DISABLED');
  157 |     } else {
  158 |       console.log('✅ Shipping already in correct state');
  159 |     }
  160 |   }
  161 | 
  162 |   // =========================
  163 |   // PROMOTIONS
  164 |   // =========================
  165 | 
  166 |   /*
  167 |   async setPromotions(value: 'ON' | 'OFF') {
  168 |     const toggle = this.xpath.enablePromotionsOrDiscounts;
  169 | 
  170 |     const state = await toggle.evaluate(el =>
  171 |       el.getAttribute('aria-checked') ||
  172 |       el.getAttribute('data-state') ||
```