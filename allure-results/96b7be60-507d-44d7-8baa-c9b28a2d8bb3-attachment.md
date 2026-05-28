# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:12:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('text=Billing') resolved to 5 elements:
    1) <label class="label">Billing</label> aka getByText('Billing').first()
    2) <p class="paragraph">Enable billing to charge users without a payment …</p> aka getByText('Enable billing to charge')
    3) <span class="ml-2">Billing</span> aka locator('span').filter({ hasText: 'Billing' })
    4) <label class="label">Shipping Address same as Billing Address</label> aka getByText('Shipping Address same as')
    5) <p class="paragraph">Enable automatic shipping address to match billin…</p> aka getByText('Enable automatic shipping')

Call log:
  - waiting for locator('text=Billing')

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
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMTQ1MTd9.rs4rCvWWiyEl1Vl_VT23B0c_w75h_6xjcNTaY-_Qa7s&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMjE3MTd9.8BgMYUplenjCCzz5LGniEi4H_tvYxbXXct2zeZ5KGO0xfnjedh&action=editor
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
              - generic [ref=e125]: Payment Settings
          - generic [ref=e126]:
            - button "Back" [ref=e127] [cursor=pointer]:
              - img [ref=e128]
            - heading "Payment Settings" [level=1] [ref=e130]
          - generic [ref=e131]:
            - generic [ref=e132]:
              - heading "Payment Settings" [level=3] [ref=e136]
              - generic [ref=e138]:
                - generic [ref=e140]:
                  - text: "Note: To configure the connection details, navigate to Home / Settings /"
                  - button "Integrations." [ref=e141] [cursor=pointer]
                - generic [ref=e142]:
                  - generic [ref=e143]:
                    - generic [ref=e144]:
                      - generic [ref=e146]:
                        - checkbox [checked] [ref=e149] [cursor=pointer]
                        - generic [ref=e150]:
                          - generic [ref=e152]: Billing
                          - paragraph [ref=e153]: Enable billing to charge users without a payment gateway
                      - generic [ref=e158]:
                        - radio "Billing" [checked] [ref=e159]
                        - generic [ref=e160]: Billing
                    - generic [ref=e163]:
                      - checkbox [ref=e166] [cursor=pointer]
                      - generic [ref=e167]:
                        - generic [ref=e169]: Credit Card
                        - paragraph [ref=e170]: Enable credit card payment during order checkout
                    - generic [ref=e171]:
                      - generic [ref=e172]: Charge Options
                      - paragraph [ref=e173]: Payments are authorized when an order is placed
                      - generic [ref=e176]:
                        - radio "Authorize Only Authorize payment at checkout and capture manually" [ref=e177]
                        - generic [ref=e178]:
                          - text: Authorize Only
                          - paragraph [ref=e179]: Authorize payment at checkout and capture manually
                      - generic [ref=e182]:
                        - radio "Authorize And Capture Capture payment when an order is placed" [ref=e183]
                        - generic [ref=e184]:
                          - text: Authorize And Capture
                          - paragraph [ref=e185]: Capture payment when an order is placed
                      - generic [ref=e188]:
                        - radio "Authorize And Charge Later Authorize payment at checkout and capture once the entire order is fulfilled" [checked] [ref=e189]
                        - generic [ref=e190]:
                          - text: Authorize And Charge Later
                          - paragraph [ref=e191]: Authorize payment at checkout and capture once the entire order is fulfilled
                    - generic [ref=e194]:
                      - checkbox [ref=e197] [cursor=pointer]
                      - generic [ref=e198]:
                        - generic [ref=e200]: Gift Card
                        - paragraph [ref=e201]: Enable gift card payments during order checkout
                    - generic [ref=e204]:
                      - checkbox [ref=e207] [cursor=pointer]
                      - generic [ref=e208]:
                        - generic [ref=e210]: Direct / Express
                        - paragraph [ref=e211]: Enable direct / express checkout options for faster order completion
                    - generic [ref=e212]:
                      - generic [ref=e214]:
                        - checkbox [checked] [ref=e217] [cursor=pointer]
                        - generic [ref=e218]:
                          - generic [ref=e220]: Coop Fund
                          - paragraph [ref=e221]: Enable payment using user’s co-op fund balance during checkout
                      - generic [ref=e223]:
                        - generic [ref=e226]:
                          - radio "Coop Fund" [checked] [ref=e227]
                          - generic [ref=e228]: Coop Fund
                        - generic [ref=e231]:
                          - radio "Money on Account SQL" [ref=e232]
                          - generic [ref=e233]: Money on Account SQL
                    - generic [ref=e234]:
                      - heading "Co-op Fund Usage Type" [level=3] [ref=e235]
                      - paragraph [ref=e236]: Choose rules for applying co-op fund deductions at checkout
                      - generic [ref=e237]:
                        - generic [ref=e239]:
                          - radio [checked] [ref=e242]
                          - generic [ref=e245]: FIFO (start date)
                        - generic [ref=e247]:
                          - radio [ref=e250]
                          - generic [ref=e253]: Expiry date (end date)
                  - generic [ref=e254]:
                    - generic [ref=e257]:
                      - checkbox [checked] [ref=e260] [cursor=pointer]
                      - generic [ref=e261]:
                        - generic [ref=e263]: Enable Multi Payment Methods
                        - paragraph [ref=e264]: Allow order processing with selection of multiple payment methods
                    - generic [ref=e267]:
                      - checkbox [ref=e270] [cursor=pointer]
                      - generic [ref=e271]:
                        - generic [ref=e273]: Shipping Address same as Billing Address
                        - paragraph [ref=e274]: Enable automatic shipping address to match billing address during checkout
                    - generic [ref=e277]:
                      - checkbox [checked] [ref=e280] [cursor=pointer]
                      - generic [ref=e281]:
                        - generic [ref=e283]: Enable Cost Centers
                        - paragraph [ref=e284]: Enable cost center selection during the order process
                    - generic [ref=e286]:
                      - text: "Note: To configure the cost center details, navigate to User Management"
                      - button "Cost Centers." [ref=e287] [cursor=pointer]
                    - generic [ref=e290]:
                      - checkbox [ref=e293] [cursor=pointer]
                      - generic [ref=e294]:
                        - generic [ref=e296]: Display All Cost Centers
                        - paragraph [ref=e297]: Display all available cost centers during the order process
                    - generic [ref=e298]:
                      - generic [ref=e300]:
                        - checkbox [ref=e303] [cursor=pointer]
                        - generic [ref=e304]:
                          - generic [ref=e306]: Enable Item Level Cost Center Selection
                          - paragraph [ref=e307]: Enable cost center selection on View Summary page; disable to show it on checkout page
                      - generic [ref=e309]:
                        - checkbox [ref=e312] [cursor=pointer]
                        - generic [ref=e313]:
                          - generic [ref=e315]: Enable External Pricing By Cost Center Account
                          - paragraph [ref=e316]: Enable external pricing integration for cost center selection per configuration
                    - generic [ref=e319]:
                      - checkbox [ref=e322] [cursor=pointer]
                      - generic [ref=e323]:
                        - generic [ref=e325]: Enable External Pricing By User Account
                        - paragraph [ref=e326]: Enable external pricing based on user account number tag
                    - generic [ref=e329]:
                      - checkbox [ref=e332] [cursor=pointer]
                      - generic [ref=e333]:
                        - generic [ref=e335]: Require Credit Card Payment
                        - paragraph [ref=e336]: Require credit card selection when multiple payment methods are used
                    - generic [ref=e339]:
                      - checkbox [ref=e342] [cursor=pointer]
                      - generic [ref=e343]:
                        - generic [ref=e345]: Allow Zero Payment Order For Coop Fund
                        - paragraph [ref=e346]: Allow orders if Coop Fund is zero or less than order total
                    - generic [ref=e349]:
                      - checkbox [ref=e352] [cursor=pointer]
                      - generic [ref=e353]:
                        - generic [ref=e355]: Approval Queue For Insufficient Funds Order
                        - paragraph [ref=e356]: Route orders with insufficient Coop Fund balance to approval queue
            - generic [ref=e357]:
              - button "Cancel" [ref=e358] [cursor=pointer]
              - button "Save" [ref=e359] [cursor=pointer]
    - button "Open Help Chat" [ref=e361] [cursor=pointer]:
      - img [ref=e362]
```

# Test source

```ts
  1   | import { Page } from '@playwright/test';
  2   | import { Xpath } from '../Utilities/Xpath';
  3   | 
  4   | export class PaymentSettingsPage {
  5   |   constructor(private page: Page, private xpath: any) {
  6   |     this.xpath = new Xpath(page);
  7   |   }
  8   | 
  9   |   // =========================
  10  |   // MAIN METHOD
  11  |   // =========================
  12  |   async configurePaymentSettings(data: any) {
  13  | 
  14  |     // =========================
  15  |     // NAVIGATE TO PAYMENT SETTINGS
  16  |     // =========================
  17  |     await this.xpath.paymentSettings.click();
  18  |     console.log('Navigating to Payment Settings');
  19  | 
  20  |     await this.page.waitForTimeout(2000);
  21  | 
  22  |     // =========================
  23  |     // PAYMENT TYPE SELECTION
  24  |     // =========================
  25  |     if (!data.paymentType.includes(',')) {
  26  |       await this.paymentTypeSelection(data.paymentType, data.paymentSubOption);
  27  |     } else {
  28  |       const payments = data.paymentType.split(',');
  29  |       const subOpts = data.paymentSubOption.split(',');
  30  | 
  31  |       for (let i = 0; i < payments.length; i++) {
  32  |         await this.paymentTypeSelection(
  33  |           payments[i].trim(),
  34  |           subOpts[i]?.trim()
  35  |         );
  36  |       }
  37  |     }
  38  | 
  39  |     // =========================
  40  |     // COST CENTER
  41  |     // =========================
  42  |     const costCenterToggle = this.xpath.costCenterStatus;
  43  |     const isCostCenterEnabled = await costCenterToggle.isChecked();
  44  | 
  45  |     if (data.costCenter === 'YES' && !isCostCenterEnabled) {
  46  |       await costCenterToggle.click();
  47  |       await this.xpath.displayAllCostCenterYes.click();
  48  |       console.log('Cost Center Enabled');
  49  |     }
  50  | 
  51  |     if (data.costCenter === 'NO' && isCostCenterEnabled) {
  52  |       await costCenterToggle.click();
  53  |       console.log('Cost Center Disabled');
  54  |     }
  55  | 
  56  |     // =========================
  57  |     // SHIPPING SAME AS BILLING
  58  |     // =========================
  59  |     const shipToggle = this.xpath.shipAddSameAsBill;
  60  |     const isShipEnabled = await shipToggle.isChecked();
  61  | 
  62  |     if (data.shipAddSameAsBillAdd === 'YES' && !isShipEnabled) {
  63  |       await shipToggle.click();
  64  |       console.log('Shipping = Billing Enabled');
  65  |     }
  66  | 
  67  |     if (data.shipAddSameAsBillAdd === 'NO' && isShipEnabled) {
  68  |       await shipToggle.click();
  69  |       console.log('Shipping ≠ Billing Enabled');
  70  |     }
  71  | 
  72  |     // =========================
  73  |     // SAVE SETTINGS
  74  |     // =========================
  75  |     await this.page.waitForTimeout(3000);
  76  |     await this.xpath.settingsSave.click();
  77  | 
  78  |     console.log('Payment settings saved');
  79  | 
  80  |     await this.xpath.settingsBack.click();
  81  | 
  82  |     await this.page.waitForTimeout(2000);
  83  | 
  84  |     await this.xpath.adminHomeLink.click();
  85  | 
  86  |     console.log('Payment settings completed');
  87  |   }
  88  | 
  89  |   // =========================
  90  |   // PAYMENT TYPE HANDLER
  91  |   // =========================
  92  |   async paymentTypeSelection(paymentType: string, subOption: string) {
  93  |     console.log(`Selecting Payment: ${paymentType} - ${subOption}`);
  94  | 
> 95  |     await this.page.locator(`text=${paymentType}`).click();
      |                                                    ^ Error: locator.click: Error: strict mode violation: locator('text=Billing') resolved to 5 elements:
  96  | 
  97  |     if (subOption) {
  98  |       await this.page.locator(`text=${subOption}`).click();
  99  |     }
  100 |   }
  101 | }
```