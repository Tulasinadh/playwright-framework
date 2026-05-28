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
            - generic [ref=e52]: Analytics
          - img [ref=e53]
        - button "Products" [ref=e57] [cursor=pointer]:
          - generic [ref=e58]:
            - img [ref=e59]
            - generic [ref=e63]: Products
          - img [ref=e64]
        - link "Themes" [ref=e67] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzcxNDMxNjZ9._3_g_9Vr4hNdQUooNXKdBIEg3bP4j8eJdrrtueLobNY&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzcxNTAzNjZ9.OGU18QiPqdAj2WRUZp9_AeG7uoOtRfW7kxMtXYs9lxcpfdadko&action=editor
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
          - generic [ref=e98]:
            - button "Open user menu" [active] [ref=e99] [cursor=pointer]:
              - generic [ref=e100]: Open user menu
              - img [ref=e101]
            - menu "Open user menu" [ref=e104]:
              - generic [ref=e105]:
                - generic [ref=e106]: Manage Account
                - link "Contact Information" [ref=e107] [cursor=pointer]:
                  - /url: /admin/users/ContactInformation
                - link "Change Password" [ref=e108] [cursor=pointer]:
                  - /url: /admin/users/ChangePassWord
              - menuitem "Log out" [ref=e109] [cursor=pointer]:
                - generic [ref=e110]: Log out
    - main [ref=e111]:
      - generic [ref=e113]:
        - list [ref=e115]:
          - listitem [ref=e116]:
            - generic [ref=e117]: Home
        - heading "Dashboard" [level=1] [ref=e119]
        - generic [ref=e120]:
          - generic "view Users" [ref=e121] [cursor=pointer]:
            - generic [ref=e122]:
              - generic [ref=e123]:
                - paragraph [ref=e124]: Total Users
                - paragraph [ref=e125]: "58"
              - img [ref=e126]
          - generic "View Products" [ref=e131] [cursor=pointer]:
            - generic [ref=e132]:
              - generic [ref=e133]:
                - paragraph [ref=e134]: Products
                - paragraph [ref=e135]: "16"
              - img [ref=e136]
          - generic "View Today's Orders" [ref=e140] [cursor=pointer]:
            - generic [ref=e141]:
              - generic [ref=e142]:
                - paragraph [ref=e143]: Orders (Today)
                - paragraph [ref=e144]: "0"
              - img [ref=e145]
  - button "Open Help Chat" [ref=e150] [cursor=pointer]:
    - img [ref=e151]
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