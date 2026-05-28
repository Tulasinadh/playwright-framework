# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.ts >> Admin Flow >> Login Test
- Location: tests\example.spec.ts:13:7

# Error details

```
Error: page.goto: SSL peer certificate or SSH remote key was not OK
Call log:
  - navigating to "http://qa-acg5.accuconnect.com/admin", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Example Domain" [level=1] [ref=e3]
  - paragraph [ref=e4]: This domain is for use in documentation examples without needing permission. Avoid use in operations.
  - paragraph [ref=e5]:
    - link "Learn more" [ref=e6]:
      - /url: https://iana.org/domains/example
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
> 19 |     await this.page.goto(Property.Adminurl);
     |                     ^ Error: page.goto: SSL peer certificate or SSH remote key was not OK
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
  52 |      await expect(this.xpath.Gen5logout).toBeVisible({ timeout: 60000 })
  53 |      await this.xpath.Gen5logout.click();
  54 |   }
  55 | }
  56 | 
```