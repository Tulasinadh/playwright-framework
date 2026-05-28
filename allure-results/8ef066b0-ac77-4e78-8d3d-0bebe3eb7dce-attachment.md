# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and General Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:7:5

# Error details

```
Error: ❌ calculateTaxCondition is missing in test data
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - generic [ref=e8] [cursor=pointer]: Admin
      - button [ref=e9] [cursor=pointer]
    - navigation [ref=e10]:
      - generic [ref=e11]:
        - link "Home" [ref=e13] [cursor=pointer]:
          - /url: /admin
          - img [ref=e14]
          - generic [ref=e17]: Home
        - link "Settings" [ref=e19] [cursor=pointer]:
          - /url: /admin/settings
          - img [ref=e20]
          - generic [ref=e23]: Settings
        - button "Orders" [ref=e26] [cursor=pointer]:
          - generic [ref=e27]:
            - img [ref=e28]
            - generic [ref=e32]: Orders
          - img [ref=e33]
        - button "Users" [ref=e37] [cursor=pointer]:
          - generic [ref=e38]:
            - img [ref=e39]
            - generic [ref=e44]: Users
          - img [ref=e45]
        - button "Analytics" [ref=e49] [cursor=pointer]:
          - generic [ref=e50]:
            - img [ref=e51]
            - generic [ref=e52]: Analytics
          - img [ref=e53]
        - button "Products" [ref=e57] [cursor=pointer]:
          - generic [ref=e58]:
            - img [ref=e59]
            - generic [ref=e63]: Products
          - img [ref=e64]
        - link "Themes" [ref=e67] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzcxNTEzMTh9.Miz7b8_qMQaiaGZkREvMdATFulBffW4joCXpoFGDQOI&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzcxNTg1MTh9.Oo8I7iTmT6lQzjVqST5XQMaYdu2NfRdljKbUhX1LFagrajyqlb&action=editor
          - img [ref=e68]
          - generic [ref=e74]: Themes
    - button "Show less" [ref=e76] [cursor=pointer]:
      - img [ref=e77]
  - generic [ref=e80]:
    - banner [ref=e81]:
      - generic [ref=e83]:
        - generic [ref=e84]:
          - generic [ref=e86]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e87]
          - generic [ref=e89]: ACGen5_LT
        - generic [ref=e90]:
          - generic [ref=e91]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e92] [cursor=pointer]:
            - img [ref=e93]
          - button "Open user menu" [ref=e99] [cursor=pointer]:
            - generic [ref=e100]: Open user menu
            - img [ref=e101]
    - main [ref=e104]:
      - generic [ref=e106]:
        - list [ref=e108]:
          - listitem [ref=e109]:
            - link "Home" [ref=e110] [cursor=pointer]:
              - /url: /admin/home
            - generic [ref=e111]: /
          - listitem [ref=e112]:
            - link "Settings" [ref=e113] [cursor=pointer]:
              - /url: /admin/settings
            - generic [ref=e114]: /
          - listitem [ref=e115]:
            - generic [ref=e116]: General Settings
        - generic [ref=e117]:
          - button "Back" [ref=e118] [cursor=pointer]:
            - img [ref=e119]
          - heading "General Settings" [level=1] [ref=e121]
        - generic [ref=e122]:
          - generic [ref=e124]:
            - generic [ref=e128]:
              - searchbox "Search settings..." [ref=e129]
              - img [ref=e130]
            - button "Filter Sections 11" [ref=e134] [cursor=pointer]:
              - img [ref=e135]
              - generic [ref=e137]: Filter Sections
              - generic [ref=e138]: "11"
            - button "Collapse All" [ref=e139] [cursor=pointer]
            - button "Save" [ref=e140] [cursor=pointer]
          - generic [ref=e141]:
            - generic [ref=e145] [cursor=pointer]:
              - img [ref=e146]
              - heading "General" [level=3] [ref=e149]
            - generic [ref=e153] [cursor=pointer]:
              - img [ref=e154]
              - heading "Assets" [level=3] [ref=e157]
            - generic [ref=e161] [cursor=pointer]:
              - img [ref=e162]
              - heading "Lists" [level=3] [ref=e165]
            - generic [ref=e169] [cursor=pointer]:
              - img [ref=e170]
              - heading "Order Management" [level=3] [ref=e173]
            - generic [ref=e177] [cursor=pointer]:
              - img [ref=e178]
              - heading "Approvals" [level=3] [ref=e181]
            - generic [ref=e185] [cursor=pointer]:
              - img [ref=e186]
              - heading "Security" [level=3] [ref=e189]
            - generic [ref=e193] [cursor=pointer]:
              - img [ref=e194]
              - heading "Products" [level=3] [ref=e197]
            - generic [ref=e201] [cursor=pointer]:
              - img [ref=e202]
              - heading "POD" [level=3] [ref=e205]
            - generic [ref=e209] [cursor=pointer]:
              - img [ref=e210]
              - heading "Data Retention" [level=3] [ref=e213]
            - generic [ref=e215]:
              - generic [ref=e217] [cursor=pointer]:
                - img [ref=e218]
                - heading "Accounting" [level=3] [ref=e221]
              - generic [ref=e223]:
                - generic [ref=e224]:
                  - generic [ref=e226]:
                    - checkbox [checked] [ref=e229] [cursor=pointer]
                    - generic [ref=e230]:
                      - generic [ref=e232]: Shipping is Taxable
                      - paragraph [ref=e233]: Apply tax to shipping charges during order processing
                  - generic [ref=e235]:
                    - checkbox [checked] [ref=e238] [cursor=pointer]
                    - generic [ref=e239]:
                      - generic [ref=e241]: Postage is Taxable
                      - paragraph [ref=e242]: Apply tax to postage charges during order processing
                  - generic [ref=e244]:
                    - generic [ref=e246]: Currency Decimals
                    - paragraph [ref=e247]: Select number of decimal places for displaying currency values
                    - generic [ref=e250]:
                      - log [ref=e252]
                      - generic [ref=e253]:
                        - generic [ref=e254]:
                          - generic [ref=e255]: "2"
                          - combobox [ref=e256]
                        - img [ref=e260]
                  - generic [ref=e263]:
                    - generic [ref=e265]: Weight Decimals
                    - paragraph [ref=e266]: Select number of decimal places for displaying weight values
                    - generic [ref=e269]:
                      - log [ref=e271]
                      - generic [ref=e272]:
                        - generic [ref=e273]:
                          - generic [ref=e274]: "4"
                          - combobox [ref=e275]
                        - img [ref=e279]
                  - generic [ref=e282]:
                    - generic [ref=e284]: Order Amount Decimals
                    - paragraph [ref=e285]: Select number of decimal places for displaying order amounts
                    - generic [ref=e288]:
                      - log [ref=e290]
                      - generic [ref=e291]:
                        - generic [ref=e292]:
                          - generic [ref=e293]: "2"
                          - combobox [ref=e294]
                        - img [ref=e298]
                - separator [ref=e301]
                - generic [ref=e303]:
                  - generic [ref=e305]:
                    - checkbox [checked] [ref=e308] [cursor=pointer]
                    - generic [ref=e309]:
                      - generic [ref=e311]: Enable Calculate Tax
                      - paragraph [ref=e312]: Calculate order tax using the users billing address
                  - generic [ref=e313]:
                    - generic [ref=e315]:
                      - checkbox [ref=e318] [cursor=pointer]
                      - generic [ref=e319]:
                        - generic [ref=e321]: Enable Tax based on Shipping Address
                        - paragraph [ref=e322]: Calculate order tax using users shipping address instead of billing address
                    - generic [ref=e324]:
                      - generic [ref=e326]: Tax Provider
                      - paragraph [ref=e327]: Select the provider used for tax calculation during orders
                      - generic [ref=e330]:
                        - log [ref=e332]
                        - generic [ref=e333]:
                          - generic [ref=e334]:
                            - generic [ref=e335]: Custom Tax
                            - combobox [ref=e337]
                          - img [ref=e341]
                    - generic [ref=e344]:
                      - text: "Note: To configure the connection details, navigate to Home / Settings /"
                      - button "Integrations." [ref=e345] [cursor=pointer]
                  - generic [ref=e347]:
                    - checkbox [checked] [ref=e350] [cursor=pointer]
                    - generic [ref=e351]:
                      - generic [ref=e353]: Enable Promotions Discounts
                      - paragraph [ref=e354]: Apply promotions and discounts to order subtotal during processing
                  - generic [ref=e356]:
                    - checkbox [ref=e359] [cursor=pointer]
                    - generic [ref=e360]:
                      - generic [ref=e362]: Enable Promotions on Order Total
                      - paragraph [ref=e363]: Apply promotions to total order amount, including all charges and tax
                  - generic [ref=e365]:
                    - checkbox [ref=e368] [cursor=pointer]
                    - generic [ref=e369]:
                      - generic [ref=e371]: Hide Pricing
                      - paragraph [ref=e372]: Hide pricing details during order processing and in order view
                  - generic [ref=e374]:
                    - checkbox [ref=e377] [cursor=pointer]
                    - generic [ref=e378]:
                      - generic [ref=e380]: Hide Available Fund Balance
                      - paragraph [ref=e381]: Hide available fund balance after selecting coop fund at checkout
                  - generic [ref=e383]:
                    - checkbox [ref=e386] [cursor=pointer]
                    - generic [ref=e387]:
                      - generic [ref=e389]: Enable NonProfit Authorization (NPA) Option
                      - paragraph [ref=e390]: Enable NPA member options and postage settings for the store
                  - generic [ref=e392]:
                    - generic [ref=e394]: Show Amounts as
                    - paragraph [ref=e395]: Select display format for amounts across the store
                    - generic [ref=e398]:
                      - log [ref=e400]
                      - generic [ref=e401]:
                        - generic [ref=e402]:
                          - generic [ref=e403]: Select display type
                          - combobox [ref=e405]
                        - img [ref=e409]
                - button "- Hide Advanced" [active] [ref=e411] [cursor=pointer]
            - generic [ref=e415] [cursor=pointer]:
              - img [ref=e416]
              - heading "Integration" [level=3] [ref=e419]
  - button "Open Help Chat" [ref=e421] [cursor=pointer]:
    - img [ref=e422]
```

# Test source

```ts
  1   | import { Page } from '@playwright/test';
  2   | import { Xpath } from '../Utilities/Xpath';
  3   | 
  4   | export interface DecimalSettingsData {
  5   |   decimalValue: number;
  6   |   orderAmountValue: number;
  7   |   weightDecimalValue: number;
  8   | 
  9   |   calculateTaxCondition: string;
  10  |   isShippingTaxable: 'Yes' | 'No';
  11  | 
  12  |   enablePromotionsORDiscounts: 'ON' | 'OFF';
  13  |   enableZeroAmountOrder: 'YES' | 'NO';
  14  | 
  15  |   paymentType: string;
  16  | }
  17  | 
  18  | export class GeneralSettingsPage {
  19  |   private xpath: Xpath;
  20  | 
  21  |   constructor(private page: Page) {
  22  |     this.xpath = new Xpath(page);
  23  |   }
  24  | 
  25  |   // =========================
  26  |   // MAIN ENTRY METHOD
  27  |   // =========================
  28  |   async applyDecimalValueSetting(data: DecimalSettingsData) {
  29  | 
  30  |     await this.navigateToGeneralSettings();
  31  | 
  32  |     await this.openAccountingTab();
  33  | 
  34  |     await this.configureTax(data.calculateTaxCondition);
  35  |     await this.configureDecimals(data);
  36  | 
  37  |     await this.setShippingTaxable(data.isShippingTaxable);
  38  |     await this.setPromotions(data.enablePromotionsORDiscounts);
  39  |     await this.setZeroAmountOrder(data.enableZeroAmountOrder);
  40  | 
  41  |     await this.saveSettings();
  42  |   }
  43  | 
  44  |   // =========================
  45  |   // NAVIGATION
  46  |   // =========================
  47  |   private async navigateToGeneralSettings() {
  48  |     await this.xpath.settings.click();
  49  |     await this.xpath.generalSettings.click();
  50  |     await this.xpath.collapseAll.click();
  51  |   }
  52  | 
  53  |   private async openAccountingTab() {
  54  |     await this.xpath.settingAccounting.click();
  55  |     await this.page.click("button:has-text('+ Show Advanced')");
  56  |   }
  57  | 
  58  |   // =========================
  59  |   // TAX CONFIGURATION
  60  |   // =========================
  61  |  private async configureTax(condition?: string) {
  62  | 
  63  |   if (!condition) {
> 64  |     throw new Error('❌ calculateTaxCondition is missing in test data');
      |           ^ Error: ❌ calculateTaxCondition is missing in test data
  65  |   }
  66  | 
  67  |   const provider = condition.split('_')[0];
  68  | 
  69  |   const current = (await this.xpath.selectedTaxProvider.textContent())?.trim() || '';
  70  | 
  71  |   if (current !== provider) {
  72  |     await this.xpath.taxProviderDropDown.click();
  73  | 
  74  |     const list = await this.xpath.taxProviderList.allTextContents();
  75  | 
  76  |     for (let i = 0; i < list.length; i++) {
  77  |       if (list[i].includes(provider)) {
  78  | 
  79  |         await this.page.keyboard.press('Home');
  80  | 
  81  |         for (let j = 0; j < i; j++) {
  82  |           await this.page.keyboard.press('ArrowDown');
  83  |         }
  84  | 
  85  |         await this.page.keyboard.press('Enter');
  86  |         break;
  87  |       }
  88  |     }
  89  |   }
  90  | }
  91  |   // =========================
  92  |   // DECIMAL SETTINGS
  93  |   // =========================
  94  |   private async configureDecimals(data: DecimalSettingsData) {
  95  |     await this.setDropdown(this.xpath.currencyDecimalDropdown, data.decimalValue);
  96  |     await this.setDropdown(this.xpath.weightDecimalDropdown, data.weightDecimalValue);
  97  |     await this.setDropdown(this.xpath.orderAmountDecimal, data.orderAmountValue);
  98  |   }
  99  | 
  100 |   private async setDropdown(locator: any, value: number) {
  101 |     await locator.click();
  102 | 
  103 |     await this.page.keyboard.press('Home');
  104 | 
  105 |     for (let i = 0; i < value - 2; i++) {
  106 |       await this.page.keyboard.press('ArrowDown');
  107 |     }
  108 | 
  109 |     await this.page.keyboard.press('Enter');
  110 |   }
  111 | 
  112 |   // =========================
  113 |   // SHIPPING TAXABLE
  114 |   // =========================
  115 |   private async setShippingTaxable(value: 'Yes' | 'No') {
  116 |     const checkbox = this.xpath.shippingIsTaxable;
  117 | 
  118 |     const isChecked = await checkbox.isChecked();
  119 | 
  120 |     if (value === 'Yes' && !isChecked) {
  121 |       await checkbox.click();
  122 |     }
  123 | 
  124 |     if (value === 'No' && isChecked) {
  125 |       await checkbox.click();
  126 |     }
  127 |   }
  128 | 
  129 |   // =========================
  130 |   // PROMOTIONS
  131 |   // =========================
  132 |   private async setPromotions(value: 'ON' | 'OFF') {
  133 |     const checkbox = this.xpath.enablePromotionsOrDiscounts;
  134 | 
  135 |     const isChecked = await checkbox.isChecked();
  136 | 
  137 |     if (value === 'ON' && !isChecked) {
  138 |       await checkbox.click();
  139 |     }
  140 | 
  141 |     if (value === 'OFF' && isChecked) {
  142 |       await checkbox.click();
  143 |     }
  144 |   }
  145 | 
  146 |   // =========================
  147 |   // ZERO AMOUNT ORDER
  148 |   // =========================
  149 |   private async setZeroAmountOrder(value: 'YES' | 'NO') {
  150 |     const checkbox = this.xpath.enableZeroAmountOrder;
  151 | 
  152 |     const isChecked = await checkbox.isChecked();
  153 | 
  154 |     if (value === 'YES' && !isChecked) {
  155 |       await checkbox.click();
  156 |     }
  157 | 
  158 |     if (value === 'NO' && isChecked) {
  159 |       await checkbox.click();
  160 |     }
  161 |   }
  162 | 
  163 |   // =========================
  164 |   // SAVE SETTINGS
```