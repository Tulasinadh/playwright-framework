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
  - waiting for locator('//h3[normalize-space()=\'Shipping\']')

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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMDM2Njd9.MJognDvWDu5_nROeyMeZcTpnDKdseTfnAFzMbZmFgj4&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczMTA4Njd9.gD2TitDMRQPkMf3wkLNrpydLKK416oI_apwkFulwwrUfrlohsm&action=editor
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
            - generic [ref=e117]: General Settings
        - generic [ref=e118]:
          - button "Back" [ref=e119] [cursor=pointer]:
            - img [ref=e120]
          - heading "General Settings" [level=1] [ref=e122]
        - generic [ref=e123]:
          - generic [ref=e125]:
            - generic [ref=e129]:
              - searchbox "Search settings..." [ref=e130]
              - img [ref=e131]
            - button "Filter Sections 11" [ref=e135] [cursor=pointer]:
              - img [ref=e136]
              - generic [ref=e138]: Filter Sections
              - generic [ref=e139]: "11"
            - button "Collapse All" [ref=e140] [cursor=pointer]
            - button "Save" [ref=e141] [cursor=pointer]
          - generic [ref=e142]:
            - generic [ref=e144]:
              - generic [ref=e146] [cursor=pointer]:
                - img [ref=e147]
                - heading "General" [level=3] [ref=e150]
              - generic [ref=e152]:
                - generic [ref=e153]:
                  - generic [ref=e155]:
                    - checkbox [ref=e158] [cursor=pointer]
                    - generic [ref=e159]:
                      - generic [ref=e161]: Enable Production Mode
                      - paragraph [ref=e162]: Enable Production Mode for live; disable for staging
                  - generic [ref=e164]:
                    - text: "Note: To configure the connection details, navigate to Home / Settings /"
                    - button "Integrations." [ref=e165] [cursor=pointer]
                  - generic [ref=e167]:
                    - checkbox [ref=e170] [cursor=pointer]
                    - generic [ref=e171]:
                      - generic [ref=e173]: Login Required For Startup Page
                      - paragraph [ref=e174]: Display login page on URL access; show guest landing page if disabled
                  - generic [ref=e176]:
                    - generic [ref=e178]: Default Country
                    - paragraph [ref=e179]: Select default country for website contact details
                    - generic [ref=e182]:
                      - log [ref=e184]
                      - generic [ref=e185]:
                        - generic [ref=e186]:
                          - generic [ref=e187]: Select a country
                          - combobox [ref=e189]
                        - img [ref=e193]
                  - generic [ref=e196]:
                    - generic [ref=e198]: Welcome Greeting Format
                    - paragraph [ref=e199]: Select the welcome greeting field
                    - generic [ref=e202]:
                      - log [ref=e204]
                      - generic [ref=e205]:
                        - generic [ref=e206]:
                          - generic [ref=e207]: Select greeting field
                          - combobox [ref=e209]
                        - img [ref=e213]
                - button "+ Show Advanced" [ref=e215] [cursor=pointer]
            - generic [ref=e217]:
              - generic [ref=e219] [cursor=pointer]:
                - img [ref=e220]
                - heading "Assets" [level=3] [ref=e223]
              - generic [ref=e225]:
                - generic [ref=e228]:
                  - checkbox [ref=e231] [cursor=pointer]
                  - generic [ref=e232]:
                    - generic [ref=e234]: Enable Digital Asset Library
                    - paragraph [ref=e235]: Enable digital asset configuration through the Assets section
                - button "+ Show Advanced" [ref=e236] [cursor=pointer]
            - generic [ref=e238]:
              - generic [ref=e240] [cursor=pointer]:
                - img [ref=e241]
                - heading "Lists" [level=3] [ref=e244]
              - generic [ref=e249]:
                - generic [ref=e251]: MailerId User Profile Tag
                - paragraph [ref=e252]: Display Mailer ID from user profile tag on presort PDF certificate
                - generic [ref=e255]:
                  - log [ref=e257]
                  - generic [ref=e258]:
                    - generic [ref=e259]:
                      - generic [ref=e260]: Select
                      - combobox [ref=e262]
                    - generic [ref=e263]:
                      - img [ref=e265]
                      - img [ref=e269]
            - generic [ref=e272]:
              - generic [ref=e274] [cursor=pointer]:
                - img [ref=e275]
                - heading "Order Management" [level=3] [ref=e278]
              - generic [ref=e280]:
                - generic [ref=e281]:
                  - generic [ref=e283]:
                    - checkbox [checked] [ref=e286] [cursor=pointer]
                    - generic [ref=e287]:
                      - generic [ref=e289]: Enable Shopping Cart
                      - paragraph [ref=e290]: Display shopping cart to end users when enabled
                  - generic [ref=e292]:
                    - generic [ref=e293]:
                      - generic [ref=e294]: Cart Items Expiry Days
                      - generic [ref=e295]: "*"
                    - paragraph [ref=e296]: Specify number of days after which cart items expire
                    - spinbutton [ref=e298]: "0"
                  - generic [ref=e300]:
                    - generic [ref=e302]: Proof Records
                    - paragraph [ref=e303]: Display selected proof records sitewide; default is 5
                    - generic [ref=e306]:
                      - log [ref=e308]
                      - generic [ref=e309]:
                        - generic [ref=e310]:
                          - generic [ref=e311]: Select proof records
                          - combobox [ref=e313]
                        - img [ref=e317]
                  - generic [ref=e320]:
                    - generic [ref=e322]: Checkout Terms and Conditions
                    - paragraph [ref=e323]: Choose terms and conditions presentation method for checkout process
                    - generic [ref=e324]:
                      - generic [ref=e325]:
                        - generic [ref=e326]:
                          - radio "User needs to check the T&C" [checked] [ref=e327]
                          - generic [ref=e328]: User needs to check the T&C
                        - generic [ref=e329]:
                          - radio "T&C selected by default" [ref=e330]
                          - generic [ref=e331]: T&C selected by default
                        - generic [ref=e332]:
                          - radio "Hide the T&C" [ref=e333]
                          - generic [ref=e334]: Hide the T&C
                        - generic [ref=e335]:
                          - radio "Force User to Accept T&C in Popup" [ref=e336]
                          - generic [ref=e337]: Force User to Accept T&C in Popup
                      - link "Terms and Conditions" [ref=e339] [cursor=pointer]:
                        - /url: "#"
                - button "+ Show Advanced" [ref=e340] [cursor=pointer]
            - generic [ref=e342]:
              - generic [ref=e344] [cursor=pointer]:
                - img [ref=e345]
                - heading "Approvals" [level=3] [ref=e348]
              - generic [ref=e350]:
                - generic [ref=e351]:
                  - generic [ref=e353]:
                    - checkbox [checked] [ref=e356] [cursor=pointer]
                    - generic [ref=e357]:
                      - generic [ref=e359]: Enable Approval Process
                      - paragraph [ref=e360]: Enable manual approval for user orders; auto-approve if disabled
                  - generic [ref=e363]:
                    - checkbox [ref=e366] [cursor=pointer]
                    - generic [ref=e367]:
                      - generic [ref=e369]: Use Enhanced Approval Process
                      - paragraph [ref=e370]: Enable advanced workflow with approval process for qualified orders
                - button "+ Show Advanced" [ref=e371] [cursor=pointer]
            - generic [ref=e373]:
              - generic [ref=e375] [cursor=pointer]:
                - img [ref=e376]
                - heading "Security" [level=3] [ref=e379]
              - generic [ref=e381]:
                - generic [ref=e382]:
                  - generic [ref=e384]:
                    - checkbox [ref=e387] [cursor=pointer]
                    - generic [ref=e388]:
                      - generic [ref=e390]: Add New User from SSO
                      - paragraph [ref=e391]: Allow adding new users via SSO
                  - generic [ref=e393]:
                    - checkbox [ref=e396] [cursor=pointer]
                    - generic [ref=e397]:
                      - generic [ref=e399]: Update User Details from SSO
                      - paragraph [ref=e400]: Allow updating user details via SSO
                  - generic [ref=e402]:
                    - checkbox [ref=e405] [cursor=pointer]
                    - generic [ref=e406]:
                      - generic [ref=e408]: Hide Header in SSO
                      - paragraph [ref=e409]: Hide header and footer for SSO users
                  - generic [ref=e411]:
                    - checkbox [ref=e414] [cursor=pointer]
                    - generic [ref=e415]:
                      - generic [ref=e417]: Hide Menu in SSO
                      - paragraph [ref=e418]: Hide menu for SSO users
                  - generic [ref=e420]:
                    - checkbox [ref=e423] [cursor=pointer]
                    - generic [ref=e424]:
                      - generic [ref=e426]: Enable Password Strength Rule
                      - paragraph [ref=e427]: Enforce strong password rules for user security
                - button "+ Show Advanced" [ref=e428] [cursor=pointer]
            - generic [ref=e430]:
              - generic [ref=e432] [cursor=pointer]:
                - img [ref=e433]
                - heading "Products" [level=3] [ref=e436]
              - generic [ref=e438]:
                - generic [ref=e439]:
                  - generic [ref=e441]:
                    - checkbox [checked] [ref=e444] [cursor=pointer]
                    - generic [ref=e445]:
                      - generic [ref=e447]: Enable Product Variants
                      - paragraph [ref=e448]: Enable variant configuration for products
                  - generic [ref=e450]:
                    - checkbox [ref=e453] [cursor=pointer]
                    - generic [ref=e454]:
                      - generic [ref=e456]: Display Featured Assets/Homepage Images
                      - paragraph [ref=e457]: Display Featured Assets or Homepage Images on user homepage
                  - generic [ref=e459]:
                    - checkbox [ref=e462] [cursor=pointer]
                    - generic [ref=e463]:
                      - generic [ref=e465]: Enable what's New in Homepage
                      - paragraph [ref=e466]: Show what's New products on homepage based on creation date
                  - generic [ref=e468]:
                    - checkbox [ref=e471] [cursor=pointer]
                    - generic [ref=e472]:
                      - generic [ref=e474]: Enable Most Popular in Homepage
                      - paragraph [ref=e475]: Show most popular products on homepage based on highest order volume
                  - generic [ref=e477]:
                    - generic [ref=e479]: Default Lead Time In Days
                    - paragraph [ref=e480]: Enter default lead time in days for order processing
                    - spinbutton [ref=e482]: "0"
                  - generic [ref=e484]:
                    - generic [ref=e486]: Product's Layout Preference
                    - paragraph [ref=e487]: Choose preferred layout for product display
                    - generic [ref=e489]:
                      - generic [ref=e490]:
                        - radio "Grid View" [ref=e491]
                        - generic [ref=e492]: Grid View
                      - generic [ref=e493]:
                        - radio "List View" [ref=e494]
                        - generic [ref=e495]: List View
                - button "+ Show Advanced" [ref=e496] [cursor=pointer]
            - generic [ref=e498]:
              - generic [ref=e500] [cursor=pointer]:
                - img [ref=e501]
                - heading "POD" [level=3] [ref=e504]
              - generic [ref=e508]:
                - checkbox [ref=e511] [cursor=pointer]
                - generic [ref=e512]:
                  - generic [ref=e514]: Enable POD
                  - paragraph [ref=e515]: Enable Print on Demand (POD) functionality and configuration
            - generic [ref=e517]:
              - generic [ref=e519] [cursor=pointer]:
                - img [ref=e520]
                - heading "Data Retention" [level=3] [ref=e523]
              - generic [ref=e528]:
                - generic [ref=e530]: Order Assets Retention Days
                - paragraph [ref=e531]: Specify retention period for order assets before deletion from repository
                - spinbutton [ref=e533]: "0"
            - generic [ref=e535]:
              - generic [ref=e537] [cursor=pointer]:
                - img [ref=e538]
                - heading "Accounting" [level=3] [ref=e541]
              - generic [ref=e543]:
                - generic [ref=e544]:
                  - generic [ref=e546]:
                    - checkbox [checked] [ref=e549] [cursor=pointer]
                    - generic [ref=e550]:
                      - generic [ref=e552]: Shipping is Taxable
                      - paragraph [ref=e553]: Apply tax to shipping charges during order processing
                  - generic [ref=e555]:
                    - checkbox [checked] [ref=e558] [cursor=pointer]
                    - generic [ref=e559]:
                      - generic [ref=e561]: Postage is Taxable
                      - paragraph [ref=e562]: Apply tax to postage charges during order processing
                  - generic [ref=e564]:
                    - generic [ref=e566]: Currency Decimals
                    - paragraph [ref=e567]: Select number of decimal places for displaying currency values
                    - generic [ref=e570]:
                      - log [ref=e572]
                      - generic [ref=e573]:
                        - generic [ref=e574]:
                          - generic [ref=e575]: "2"
                          - combobox [ref=e576]
                        - img [ref=e580]
                  - generic [ref=e583]:
                    - generic [ref=e585]: Weight Decimals
                    - paragraph [ref=e586]: Select number of decimal places for displaying weight values
                    - generic [ref=e589]:
                      - log [ref=e591]
                      - generic [ref=e592]:
                        - generic [ref=e593]:
                          - generic [ref=e594]: "4"
                          - combobox [ref=e595]
                        - img [ref=e599]
                  - generic [ref=e602]:
                    - generic [ref=e604]: Order Amount Decimals
                    - paragraph [ref=e605]: Select number of decimal places for displaying order amounts
                    - generic [ref=e608]:
                      - log [ref=e610]
                      - generic [ref=e611]:
                        - generic [ref=e612]:
                          - generic [ref=e613]: "2"
                          - combobox [ref=e614]
                        - img [ref=e618]
                - button "+ Show Advanced" [ref=e620] [cursor=pointer]
            - generic [ref=e622]:
              - generic [ref=e624] [cursor=pointer]:
                - img [ref=e625]
                - heading "Integration" [level=3] [ref=e628]
              - generic [ref=e630]:
                - generic [ref=e631]:
                  - generic [ref=e633]:
                    - text: "Note: To configure the connection details, navigate to Home / Settings /"
                    - button "Integrations." [ref=e634] [cursor=pointer]
                  - generic [ref=e636]:
                    - generic [ref=e638]: CASS Provider
                    - paragraph [ref=e639]: Select CASS provider for address validation and standardization
                    - generic [ref=e642]:
                      - log [ref=e644]
                      - generic [ref=e645]:
                        - generic [ref=e646]:
                          - generic [ref=e647]: Select provider
                          - combobox [ref=e649]
                        - img [ref=e653]
                  - generic [ref=e656]:
                    - generic [ref=e658]: NCOA Provider
                    - paragraph [ref=e659]: Select NCOA provider for address change validation
                    - generic [ref=e662]:
                      - log [ref=e664]
                      - generic [ref=e665]:
                        - generic [ref=e666]:
                          - generic [ref=e667]: Select provider
                          - combobox [ref=e669]
                        - img [ref=e673]
                  - generic [ref=e676]:
                    - generic [ref=e678]: Presort Provider
                    - paragraph [ref=e679]: Select presort provider for mail sorting and processing
                    - generic [ref=e682]:
                      - log [ref=e684]
                      - generic [ref=e685]:
                        - generic [ref=e686]:
                          - generic [ref=e687]: Select provider
                          - combobox [ref=e689]
                        - img [ref=e693]
                  - generic [ref=e696]:
                    - generic [ref=e698]: Order Data Push Provider
                    - paragraph [ref=e699]: Select order data push provider for seamless integration
                    - generic [ref=e702]:
                      - log [ref=e704]
                      - generic [ref=e705]:
                        - generic [ref=e706]:
                          - generic [ref=e707]: Select provider
                          - combobox [ref=e709]
                        - img [ref=e713]
                - button "+ Show Advanced" [ref=e715] [cursor=pointer]
  - button "Open Help Chat" [ref=e717] [cursor=pointer]:
    - img [ref=e718]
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
> 21  |     await this.xpath.shippingSettings.click();
      |                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  66  |   await this.xpath.uspsDropdown.click();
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
```