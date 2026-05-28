# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:12:5

# Error details

```
TypeError: _Payment_Setting.PaymentSettingsPage is not a constructor
```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | 
  3  | import { AdminLoginandLogout } from '../Admin/AdminLoginPage';
  4  | import { GeneralSettingsPage } from '../Admin/General_Setting';
  5  | import { ShippingSettingsPage } from '../Admin/Shipping_Setting';
  6  | import { PaymentSettingsPage } from '../Admin/Payment_Setting';
  7  | import { JsonDataReader } from '../utilities/JsonDataReader';
  8  | import { Xpath } from '../Utilities/Xpath';
  9  | 
  10 | import { mapTestData } from '../Admin/Mappers';
  11 | 
  12 | test('Login and Settings Test', async ({ page }) => {
  13 | 
  14 |   // =========================
  15 |   // INIT PAGE OBJECTS
  16 |   // =========================
  17 |   const admin = new AdminLoginandLogout(page);
  18 |   const xpath = new Xpath(page);
  19 |   const settings = new GeneralSettingsPage(page);
  20 |   const shipping = new ShippingSettingsPage(page, xpath);
> 21 |   const Payment = new PaymentSettingsPage(page, xpath);
     |                   ^ TypeError: _Payment_Setting.PaymentSettingsPage is not a constructor
  22 | 
  23 |   // =========================
  24 |   // LOGIN
  25 |   // =========================
  26 |   await admin.loginAdmin();
  27 | 
  28 |   // =========================
  29 |   // FETCH RAW DATA
  30 |   // =========================
  31 |   const rawData = JsonDataReader.getByTestId(1);
  32 | 
  33 |   if (!rawData) {
  34 |     throw new Error('Test data not found');
  35 |   }
  36 | 
  37 |   // =========================
  38 |   // MAP DATA → TYPED MODEL
  39 |   // =========================
  40 |   const typedData = mapTestData(rawData);
  41 | 
  42 |   // =========================
  43 |   // GENERAL SETTINGS FLOW
  44 |   // =========================
  45 |   await settings.applyDecimalValueSetting(typedData);
  46 | 
  47 |   // =========================
  48 |   // SHIPPING SETTINGS FLOW
  49 |   // =========================
  50 | await shipping.configureShippingSettings(typedData);
  51 | 
  52 |   // =========================
  53 |   //  PAYMENT SETTINGS FLOW
  54 |   // =========================
  55 | await Payment.configurePaymentSettings(typedData);
  56 | 
  57 | 
  58 |   // =========================
  59 |   // LOGOUT
  60 |   // =========================
  61 |   await admin.AdminlogOut();
  62 | });
```