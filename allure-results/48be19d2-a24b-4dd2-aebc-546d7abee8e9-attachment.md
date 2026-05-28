# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.ts >> Admin Flow >> Login Test
- Location: tests\example.spec.ts:13:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//i[@title=\'Log out\']')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 60000ms
  - waiting for locator('//i[@title=\'Log out\']')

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
            - generic [ref=e55]: Analytics
          - img [ref=e56]
        - button "Products" [ref=e60] [cursor=pointer]:
          - generic [ref=e61]:
            - img [ref=e62]
            - generic [ref=e67]: Products
          - img [ref=e68]
        - link "Themes" [ref=e71] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzcxNDMxNzh9.DPHRKYB98mc4q0jhiRDkBM6JwXy9XmD_psMAFJdBSzU&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzcxNTAzNzl9.yvZ8cwPNAgaF6BzTe29PLPfdde0e-ZjT4QUA4U_VwjQcwmawrv&action=editor
          - img [ref=e72]
          - generic [ref=e78]: Themes
    - button "Show less" [ref=e80] [cursor=pointer]:
      - img [ref=e81]
  - generic [ref=e84]:
    - banner [ref=e85]:
      - generic [ref=e87]:
        - generic [ref=e88]:
          - generic [ref=e90]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e91]
          - generic [ref=e93]: ACGen5_LT
        - generic [ref=e94]:
          - generic [ref=e95]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e96] [cursor=pointer]:
            - img [ref=e97]
          - generic [ref=e106]:
            - button "Open user menu" [active] [ref=e107] [cursor=pointer]:
              - generic [ref=e108]: Open user menu
              - img [ref=e109]
            - menu "Open user menu" [ref=e112]:
              - generic [ref=e113]:
                - generic [ref=e114]: Manage Account
                - link "Contact Information" [ref=e115] [cursor=pointer]:
                  - /url: /admin/users/ContactInformation
                - link "Change Password" [ref=e116] [cursor=pointer]:
                  - /url: /admin/users/ChangePassWord
              - menuitem "Log out" [ref=e117] [cursor=pointer]:
                - generic [ref=e118]: Log out
    - main [ref=e119]:
      - generic [ref=e121]:
        - list [ref=e123]:
          - listitem [ref=e124]:
            - generic [ref=e125]: Home
        - heading "Dashboard" [level=1] [ref=e127]
        - generic [ref=e128]:
          - generic "view Users" [ref=e129] [cursor=pointer]:
            - generic [ref=e130]:
              - generic [ref=e131]:
                - paragraph [ref=e132]: Total Users
                - paragraph [ref=e133]: "58"
              - img [ref=e134]
          - generic "View Products" [ref=e139] [cursor=pointer]:
            - generic [ref=e140]:
              - generic [ref=e141]:
                - paragraph [ref=e142]: Products
                - paragraph [ref=e143]: "16"
              - img [ref=e144]
          - generic "View Today's Orders" [ref=e149] [cursor=pointer]:
            - generic [ref=e150]:
              - generic [ref=e151]:
                - paragraph [ref=e152]: Orders (Today)
                - paragraph [ref=e153]: "0"
              - img [ref=e154]
  - button "Open Help Chat" [ref=e159] [cursor=pointer]:
    - img [ref=e160]
```

# Test source

```ts
  1  | import { Page, expect } from '@playwright/test';
  2  | import { Property } from '../Utilities/Property';
  3  | import { Xpath } from '../Utilities/Xpath';
  4  | 
  5  | export class AdminLoginandLogout {
  6  | 
  7  |   private xpath: Xpath;
  8  | 
  9  |   constructor(private page: Page) {
  10 |     // Create instance of Xpath with page
  11 |     this.xpath = new Xpath(page);
  12 |   }
  13 | 
  14 |   async loginAdmin() {
  15 | 
  16 |     console.log("Admin Login: Starting login process.");
  17 | 
  18 |     // Navigate using Property
  19 |     await this.page.goto(Property.Adminurl);
  20 | 
  21 |     console.log(`Navigated to Admin URL: ${Property.Adminurl}`);
  22 | 
  23 |     // Set viewport
  24 |     await this.page.setViewportSize({ width: 1920, height: 1080 });
  25 | 
  26 |     // Zoom out (optional UI fix)
  27 |     await this.page.evaluate(() => {
  28 |       document.body.style.zoom = "80%";
  29 |     });
  30 | 
  31 |     // Username - using instance locator
  32 |     await expect(this.xpath.userName).toBeVisible({ timeout: 60000 });
  33 |     await this.xpath.userName.fill(Property.AdminNamel1);
  34 | 
  35 |     // Password - using instance locator
  36 |     await this.xpath.password.fill(Property.AdminPwdl1);
  37 | 
  38 |     // Login click - using instance locator
  39 |     await this.xpath.loginButton.click();
  40 | 
  41 |     await this.page.waitForLoadState('networkidle');
  42 | 
  43 |     console.log("Admin login successful.");
  44 |   }
  45 | 
  46 |   async AdminlogOut() {
  47 |     //Click on MY account Menu
  48 |       await expect(this.xpath.MyAccountMenu).toBeVisible({ timeout: 60000 })
  49 |      await this.xpath.MyAccountMenu.click();
  50 | 
  51 |        //Click on Logut option
> 52 |      await expect(this.xpath.Gen5logout).toBeVisible({ timeout: 60000 })
     |                                          ^ Error: expect(locator).toBeVisible() failed
  53 |      await this.xpath.Gen5logout.click();
  54 |   }
  55 | }
  56 | 
```