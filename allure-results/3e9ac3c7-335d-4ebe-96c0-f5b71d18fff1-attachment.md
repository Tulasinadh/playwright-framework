# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and General Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:7:5

# Error details

```
Error: Test data not found
```

# Page snapshot

```yaml
- generic [ref=e5]:
  - img "Company logo"
  - paragraph [ref=e7]: Sign in to your account to continue.
  - generic [ref=e10]: Loading...
```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | import { AdminLoginandLogout } from '../Admin/AdminLoginPage';
  3  | import { GeneralSettingsPage } from '../Admin/General_Setting';
  4  | import { JsonDataReader } from '../utilities/JsonDataReader';
  5  | import { DecimalSettingsData } from '../Admin/General_Setting';
  6  | 
  7  | test('Login and General Settings Test', async ({ page }) => {
  8  | 
  9  |   const admin = new AdminLoginandLogout(page);
  10 | 
  11 |   // 🔹 Step 1: Login
  12 |   await admin.loginAdmin();
  13 | 
  14 |   // 🔹 Step 2: Get JSON data
  15 |   const data = JsonDataReader.getByTestId(1);
  16 | 
  17 |   if (!data) {
> 18 |     throw new Error('Test data not found');
     |           ^ Error: Test data not found
  19 |   }
  20 | 
  21 |   // 🔹 Step 3: Type assertion (safe & clean)
  22 |   const typedData = data as DecimalSettingsData;
  23 | 
  24 |   // 🔹 Step 4: Page object
  25 |   const settings = new GeneralSettingsPage(page);
  26 | 
  27 |   // 🔹 Step 5: Execute
  28 |   await settings.applyDecimalValueSetting(typedData);
  29 | 
  30 |   // 🔹 Step 6: Logout
  31 |   await admin.AdminlogOut();
  32 | });
```