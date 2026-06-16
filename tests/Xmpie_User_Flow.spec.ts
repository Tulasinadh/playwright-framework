import { test } from '@playwright/test';

import { AdminLoginandLogout } from '../Admin/AdminLoginPage';
import { GeneralSettingsPage } from '../Admin/General_Setting';
import { ShippingSettingsPage } from '../Admin/Shipping_Setting';
import { PaymentSettingsPage } from '../Admin/Payment_Setting';
import { ProductPricingPage } from '../Admin/ItemPrice_setting';
import { JsonDataReader } from '../Utilities/JsonDataReader';
import { Xpath } from '../Utilities/Xpath';
import { BasePriceSetup } from '../Admin/Base Price_Setting';
import { DiscountPage } from '../Admin/Discount_Setting';
import { mapTestData } from '../Admin/Mappers';
import { AddonPricingPage } from '../Admin/AddOn_Setting';
import { CouponPage } from '../Admin/Coupon_Settings';
import { TaxSettingsPage } from '../Admin/Tax_Setting';
import { FulfillmentPage } from '../Admin/Fulfillment_Setting';
import { PostagePage } from '../Admin/Postage_Setting';
import { ShippingPricePage} from '../Admin/Shipping Price_Setting';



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
  const Discount = new DiscountPage(page, xpath);
  const Addon = new AddonPricingPage(page, xpath);
  const Coupon = new CouponPage(page, xpath);
  const Tax = new TaxSettingsPage(page, xpath);
  const fulfillment = new FulfillmentPage(page, xpath);
  const ShippingPrice = new ShippingPricePage(page, xpath);
  const Postage = new PostagePage(page, xpath);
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
//Discount Setting Flow
// =========================
await Discount.discount(typedData);
// =========================
//Addon Setting Flow
// =========================
await Addon.addAddonPrice(typedData);
//CouponCode Setting Flow
// =========================
await Coupon.couponCodePrice(typedData);
//Postage Setting Flow
// =========================
await Postage.postageSetting(typedData);
// =========================
// Tax Setting Flow
// =========================
await Tax.taxSettings(typedData);
// Shipping price Setting Flow
// =========================
await ShippingPrice.shippingPriceSetting(typedData);
// =========================
// Fulfillment Setting Flow
// =========================
await fulfillment.processFulfillmentSettings(typedData);
//await fulfillment.fullfillmentdetails(typedData);
//await fulfillment.deleteingFullfillmentDetails(); 
  // =========================
  // LOGOUT
  // =========================
  await admin.AdminlogOut();
});