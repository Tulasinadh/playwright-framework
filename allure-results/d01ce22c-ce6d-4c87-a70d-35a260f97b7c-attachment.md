# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//a[normalize-space()=\'Overview\']')
    - locator resolved to <a href="/admin/products" class="block py-2 px-4 text-base font-bold text-gray-600 hover:bg-gray-100 hover:text-gray-900 hover:rounded-xl font-medium">Overview</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable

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
          - button "Products" [ref=e66] [cursor=pointer]:
            - generic [ref=e67]:
              - img [ref=e68]
              - generic [ref=e72]: Products
            - img [ref=e73]
          - link "Themes" [ref=e76] [cursor=pointer]:
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzQyNzl9.UV0yJZWY14Xjmj6n8UOhXRVi-8MmCjmS7RxeVPo3pvM&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODE0Nzl9.q3nLxJ7qfPCD-qAs6kFe7i8jykEaP6PCgRNEvRlSdHMusnojmy&action=editor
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
                      - checkbox [checked] [ref=e270] [cursor=pointer]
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
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { BasePriceData } from './Admin_types';
  3   | import { Xpath } from '../Utilities/Xpath';
  4   | import { expect } from '@playwright/test';
  5   | 
  6   | export class BasePriceSetup {
  7   |  
  8   |   constructor(private page: Page, private xpath: any) {}
  9   | 
  10  |   async setupBasePrice(data: BasePriceData) {
  11  |     try {
  12  |       // Navigate to Products Overview
  13  | // Navigate to Products Overview
  14  | const productsOverview = this.xpath.productsOverview;
  15  | 
  16  | if (await productsOverview.isVisible()) {
  17  |   await productsOverview.click();
  18  |   console.log('Clicked Products Overview');
  19  | } else {
  20  |   console.log('Products Overview not visible, clicking fallback element');
  21  | 
  22  |   const fallback = this.xpath.product; // <-- Products icon locator from your XPath class
  23  | 
  24  |   await fallback.click();
  25  | 
  26  |   await expect(productsOverview).toBeVisible({ timeout: 10000 });
> 27  |   await productsOverview.click();
      |                          ^ Error: locator.click: Test timeout of 30000ms exceeded.
  28  | }
  29  | console.log('Navigated to Products Overview');
  30  | 
  31  | 
  32  |       // Search product
  33  |       await this.page.locator('#ProductsSearchBox').fill(data.productType);
  34  |       await this.page.locator('#EditLink').click();
  35  | 
  36  |       // Product status
  37  |       const statusCheckbox = this.xpath.ProductStatus;
  38  |       const isActive = await statusCheckbox.isChecked();
  39  | 
  40  |       console.log('Checkbox selected:', isActive);
  41  | 
  42  |       if (isActive) {
  43  |         console.log('Product is ACTIVE. Turning OFF...');
  44  |         await statusCheckbox.click();
  45  | 
  46  |         await this.xpath.productAlertOK.click();
  47  |         await this.page.waitForTimeout(5000);
  48  |       }
  49  | 
  50  |       // Update product code
  51  |       const codeBox = this.xpath.ProductCodeTextBox;
  52  |         await codeBox.click();
  53  |       await codeBox.fill(data.productType);
  54  | 
  55  |       // Pricing section
  56  | await this.xpath.collapseAll.click();
  57  | await this.xpath.prodPricing.click();
  58  | 
  59  |       const basePriceBox = this.xpath.BasePriceTextBox;
  60  |       await basePriceBox.click();
  61  |     await basePriceBox.fill(String(data.productBasePrice));
  62  | 
  63  | 
  64  |       // Download price
  65  |     const downloadBox = this.xpath.downloadPrice;
  66  |     await downloadBox.fill(String(data.downloadPrice));
  67  | 
  68  |       // Advanced section
  69  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  70  | 
  71  | const taxToggle = this.xpath.taxExemptCheckBox;
  72  | 
  73  | // get current state
  74  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  75  | 
  76  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  77  |   if (!isOn) {
  78  |     await taxToggle.click();
  79  |   }
  80  |   console.log('Tax Exempt set to YES');
  81  | } else {
  82  |   if (isOn) {
  83  |     await taxToggle.click();
  84  |   }
  85  |   console.log('Tax Exempt set to NO');
  86  | }
  87  |       // Save product
  88  |     await this.xpath.productInfoSave.click();
  89  |       console.log('Product Info saved');
  90  | 
  91  |       // Turn product back ON
  92  |       await statusCheckbox.click();
  93  |      await this.xpath.productAlertOK.click();
  94  | 
  95  |       console.log('Product Alert OK clicked');
  96  | 
  97  |       // Navigate home
  98  |      await this.xpath.adminHomeLink.click();
  99  | 
  100 |       console.log('Product setup completed:', data.productType);
  101 | 
  102 |     } catch (error: any) {
  103 |       console.error('Product Setup Failed:', error.message);
  104 |       throw error;
  105 |     }
  106 |   }
  107 | }
```