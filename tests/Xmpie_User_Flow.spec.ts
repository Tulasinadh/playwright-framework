import { test } from '@playwright/test';

import { AdminLoginandLogout } from '../Admin/AdminLoginPage';
import { GeneralSettingsPage } from '../Admin/General_Setting';
import { ShippingSettingsPage } from '../Admin/Shipping_Setting';
import { PaymentSettingsPage } from '../Admin/Payment_Setting';
import { ProductPricingPage } from '../Admin/ItemPrice_setting';
import { JsonDataReader } from '../utilities/JsonDataReader';
import { Xpath } from '../Utilities/Xpath';
import { BasePriceSetup } from '../Admin/Base Price_Setting';

import { mapTestData } from '../Admin/Mappers';

test('Login and Settings Test', async ({ page }) => {
  test.setTimeout(500000);

  // =========================
  // INIT PAGE OBJECTS
  // =========================
  const admin = new AdminLoginandLogout(page);
  const xpath = new Xpath(page);
  const settings = new GeneralSettingsPage(page);
  const shipping = new ShippingSettingsPage(page, xpath);
  const Payment = new PaymentSettingsPage(page, xpath);
 const itemPrice = new ProductPricingPage(page, xpath);
  const BasePrice = new BasePriceSetup(page, xpath);
  // =========================
  // LOGIN
  // =========================
  await admin.loginAdmin();

  // =========================
  // FETCH RAW DATA
  // =========================
  const rawData = JsonDataReader.getByTestId(1);

  if (!rawData) {
    throw new Error('Test data not found');
  }

  // =========================
  // MAP DATA → TYPED MODEL
  // =========================
  const typedData = mapTestData(rawData);

  // =========================
  // GENERAL SETTINGS FLOW
  // =========================
  await settings.applyDecimalValueSetting(typedData);

  // =========================
  // SHIPPING SETTINGS FLOW
  // =========================
await shipping.configureShippingSettings(typedData);

  // =========================
  //  PAYMENT SETTINGS FLOW
  // =========================
await Payment.configureAllSettings(typedData);
  // =========================
    //Base Price Setup
  // =========================
await BasePrice.setupBasePrice(typedData);

// =========================
  //  PAYMENT SETTINGS FLOW
  // =========================
await itemPrice.itemPerPrice(typedData);

  // =========================
  // LOGOUT
  // =========================
  await admin.AdminlogOut();
});