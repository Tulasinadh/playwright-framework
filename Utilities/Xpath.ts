import { Page, Locator } from '@playwright/test';

export class Xpath {

  // ================= Common Details =================
  userName: Locator;
  password: Locator;
  loginButton: Locator;
  forgetPassword: Locator;
  adminHomeLink: Locator;

  // ================= Settings =================
 
  settings: Locator;
  generalSettings: Locator;
  shippingSettings: Locator;
  paymentSettings: Locator;
  taxSettings: Locator;
  fulfillmentLocationsSettings: Locator;
  collapseAll: Locator;


  // ================= Save and Back =================
  settingsSave: Locator;
  settingsBack: Locator;
  GeneralsettingsBack: Locator;

  // ************ Accounting ************
  settingAccounting: Locator;
  taxEnabled: Locator;
  taxProviderDropDown: Locator;
  taxProviderList: Locator;
  selectedTaxProvider: Locator;
  enablePromotionsOrDiscounts: Locator;
  currencyDecimalDropdown: Locator;
  weightDecimalDropdown: Locator;
  orderAmountDecimal: Locator;
  shippingIsTaxable: Locator;

  // ************ Order Management ************
  settingOrderManagement: Locator;
  enableZeroAmountOrder: Locator;
  showBillingAddressToZeroAmount: Locator;

  // ************ Shipping Weight Settings ************
  enableWeightPackage: Locator;
  orderShippingHandlingFee: Locator;
  feeEnterTextBox: Locator;

  // ************ UPS ************
  upsDropdown: Locator;
  upsNextDaySelectBox: Locator;
  upsShippingSelectBox: Locator;

  // ************ USPS ************
  uspsDropdown: Locator;
  uspsShippingSelectBox: Locator;
  uspsPrioritySelectBox: Locator;

  // ************ Shipping Basis ************
  shippingBasis: Locator;
  shippingPriceBasis: Locator;
  defaultLocation: Locator;
  defaultPackageWeight: Locator;

    // ================= Payment Settings =================

  billingCheckBox: Locator;
  billingSubOption: Locator;

  coOpFund: Locator;
  coopFundSubOption: Locator;
  moneyOnAccountSQL: Locator;
  cffifo: Locator;
  cfExpiryDate: Locator;

  creditCardStatus: Locator;
  ccAutoNet: Locator;
  ccBrainTree: Locator;
  ccPayPal: Locator;

  ccOnly: Locator;
  ccACap: Locator;
  ccChargeLater: Locator;

  giftCardStatus: Locator;
  giftCardSQLRadioButton: Locator;

  costCenterStatus: Locator;
  displayAllCostCenterYes: Locator;

  shipAddSameAsBill: Locator;

  // ================= Products =================

  product: Locator;
  promotionsIconL1: Locator;

  productsOverview: Locator;
  productsSearchBox: Locator;
  editLink: Locator;
  productStatus: Locator;
  productAlertOK: Locator;
  prodPricing: Locator;
  productCodeTextBox: Locator;
  basePriceTextBoxDynamic: Locator;
  productInfoSave: Locator;
  taxExemptCheckBox: Locator;
  downloadPrice: Locator;

  // ================= Pricing =================

  pricingIcon: Locator;
  pricingSearchBox: Locator;
  priceDetailsLink: Locator;
  priceEditLink: Locator;
  priceEnterTextBox: Locator;
  priceMinimumQuantity: Locator;
  priceTypeDropDown: Locator;
  weightEnterTextBox: Locator;
  shippingTypeDropDown: Locator;
  selectShippingDropDown: Locator;
  priceDetailsSaveButton: Locator;

  // ================= Postage =================

  postageIcon: Locator;
  postageSearch: Locator;
  postageEditLink: Locator;
  postagePrice: Locator;
  minimumQuantity: Locator;
  postagePriceSave: Locator;

  // ================= Promotions =================

  promotionsSearch: Locator;
  promotionsEdit: Locator;
  promotionDiscountToggle: Locator;
  promotionDiscountActive: Locator;
  promotionValue: Locator;
  promotionName: Locator;
  promotionSave: Locator;
  promotionCouponValue: Locator;

  // ================= Taxes =================

  taxEditLink: Locator;
  taxValue: Locator;
  taxSaveButton: Locator;

  // ================= Fulfillment =================

  fullFillmentEdit: Locator;
  shippingHandlingEdit: Locator;
  shippingMarkupEdit: Locator;
  shippingDropDown: Locator;
  markupDropDown: Locator;
  fullfillmentSave: Locator;

  // ================= Login =================

  username: Locator;
  pwd: Locator;
  loginBtn: Locator;
  userLoginButton: Locator;

  // ================= Menu =================

  menuBar: Locator;
  categories: Locator;
  dynamicCategories: Locator;

  homeImageL1: Locator;
  dynamicPrintNameL1: Locator;
  dynamicEmailNameL1: Locator;
  staticPrintNameL1: Locator;
  staticInventoryNameL1: Locator;
  broadcastNameL1: Locator;

  dynamicPrintSelect: Locator;
  productClose: Locator;
  next1: Locator;

    // Ship to my address
  shipToMyAddress: Locator;
  shipToMyAddressDownload: Locator;
  shipToMyAddressDownLoadPrint: Locator;
  quantity: Locator;
  shippingRefresh: Locator;
  phoneTextBox: Locator;
  shippingMethodsLink: Locator;
  multiShippingMethodsLink: Locator;
  shippingSelect: Locator;
  selectedShippingValue: Locator;
  orderBaseSelectedShippingValue: Locator;
  orderBaseSelectedShippingValueL1: Locator;
  upsShippingMethod: Locator;
  uspsShippingMethod: Locator;

  // Download
  download: Locator;

  // Select list details
  listSearchBox: Locator;
  listCheckbox: Locator;
  dropshipmentWithList: Locator;
  continueSelectList: Locator;

  // View Summary Page
  addonPrice: Locator;
  addonPriceB1: Locator;
  userAddonCheckbox: Locator;
  userAddonCheckBoxDSWL: Locator;
  userAddonSelectList: Locator;

  vstQuantity: Locator;
  vstQuantityB1: Locator;
  vstQuantityB2: Locator;
  layout2VSQuantity: Locator;

  vsItemPrice: Locator;
  vsItemPriceB1: Locator;
  vsSubTotal: Locator;
  vsSubTotalB1: Locator;
  vsSubTotalB2: Locator;

  vsDownload: Locator;
  vsDiscountApplied: Locator;
  vsDiscountAppliedB1: Locator;
  vsDiscountAppliedB2: Locator;

  vsDiscountPercent: Locator;
  layout2VSDiscountPercent: Locator;
  layout2VSDiscountPercentB1: Locator;
  layout2VSDiscountPercent1: Locator;

  vsAddonOs: Locator;
  vsAddonOsB1: Locator;
  vsPostagePrice: Locator;
  vsDownloadPrice: Locator;
  vsLayout2DownloadPrice: Locator;
  vsLayout1DownloadPrice: Locator;

  vsTotalPrice: Locator;
  vsTotalPriceB1: Locator;
  vsTotalPriceB2: Locator;
  viewSummaryData: Locator;

  // Shopping Cart
  sCartQuantity: Locator;
  sCartItemPrice: Locator;
  sCartAmount: Locator;
  sCartTotal: Locator;

    // Enable promotions / discounts
  sCartDownLoadAmountOFF: Locator;
  sCartAmountOFF: Locator;
  sCartDownLoadAmountOFF1: Locator;
  sCartAmountOFF1: Locator;
  sCartLandingDownLoadAmountOFF1: Locator;
  sCartLandingAmountOFF1: Locator;

  addToCart: Locator;
  checkout: Locator;
  vsPageProof: Locator;

  shoppingCartLinkC: Locator;
  continueShoppingLinkC: Locator;
  errorMsgInShoppingCart: Locator;
  orgUnitName: Locator;

  emptyCartLinkC: Locator;
  emptyCartConfirmOKButton: Locator;

  shippingAddressValueRO: Locator;
  billingAddressValueRO: Locator;
  shippingAddressValueRO1: Locator;
  billingAddressValueRO1: Locator;

  orderCheckoutGridQuantity: Locator;
  orderCheckoutGridItemPrice: Locator;
  orderCheckoutGridDiscount: Locator;
  orderCheckoutGridPostage: Locator;
  orderCheckoutGridAmount: Locator;

  orderCheckOutGridDownloadItemPrice: Locator;
  orderCheckOutGridDownloadDiscount: Locator;
  orderCheckOutGridShippingOrPostageBroadCast: Locator;
  orderCheckOutGridDownloadAmount: Locator;
  orderCheckOutGridDownloadAmountS: Locator;

  orderCheckOutGridOrderBaseAmounto: Locator;
  orderCheckoutGridAmounto: Locator;
  orderCheckoutGridQuantitys: Locator;

  // Checkout page
  savedShipToMyAddress: Locator;
  multipleShipping: Locator;
  addNewSplitShipAddress: Locator;
  rdbtnShippingContact: Locator;

  sameAsBillAddStatus: Locator;
  shipAddSameAsBillUnCheckbox: Locator;
  billingAddressValue: Locator;
  shippingAddressValue: Locator;
  shippingAddressSelectLink: Locator;

  splitShipAddress1: Locator;
  splitShipCity: Locator;
  splitShipZip: Locator;
  splitShipCountryDDL: Locator;
  splitShipStateDDL: Locator;
  splitShipAddressSave: Locator;
  saveAddress: Locator;
  splitQuantity: Locator;
  shippingDropdown: Locator;
  btnSelectedAddresses: Locator;
  selectedAddresses: Locator;

  // View Orders
  userViewOrdersShippingDetailsLink: Locator;
  userViewOrdersShippingDetailsPopUpOK: Locator;
  userViewOrdersBillingAddress: Locator;
  userViewOrdersShippingAddress: Locator;
  userViewOrdersShippingAddressL1: Locator;

  // Billing popup
  billingEditLink: Locator;
  billingPopAdd1TextBox: Locator;
  billingPopAdd2TextBox: Locator;
  billingPopAdd1TextBoxL1: Locator;
  billingPopAdd2TextBoxL1: Locator;
  billingPopAdd3TextBoxL1: Locator;

  billingPopSaveButton: Locator;
  billingPopCancelButton: Locator;

  // Shipping popup
  shippingEditLink: Locator;
  shippingPopAdd1TextBox: Locator;
  shippingPopAdd2TextBox: Locator;
  shippingPopZipTextBox: Locator;
  shippingPopStateDropdownL1: Locator;
  shippingPopStateDropdown: Locator;
  shippingPopCountryDropdownL1: Locator;

   // Split Ship
  ShipToMyAddress_splitship: Locator;
  ShippingRefresh_splitship: Locator;
  ShippingSelect_splitship: Locator;
  SelectedShippingValue_splitship: Locator;

  ShippingPopZipTextBoxL1: Locator;
  ShippingPopAdd1TextBoxL1: Locator;
  ShippingPopAdd2TextBoxL1: Locator;
  ShippingPopAdd3TextBoxL1: Locator;

  ShippingPopSaveButton: Locator;
  ShippingPopCancelButton: Locator;

  ordershipping: Locator;
  ordershippingmethodselection: Locator;

  ShippingDetailsToNext: Locator;
  BillingDetailsToNext: Locator;

  OCHandilingfee: Locator;
  OPhandilingfee: Locator;

  PromotionCodeTextBox: Locator;
  PromotionApplyButton: Locator;

  OCSubTotal: Locator;
  OCPromotionDiscount: Locator;
  OCShippingPrice: Locator;
  OCTaxPercentage: Locator;
  OCTaxPercentageB1: Locator;
  OCTaxAmount: Locator;
  OCTaxAmountB1: Locator;
  OCTotal: Locator;
  OCTotalB1: Locator;
  OCTotalShippingPrice: Locator;

  OCBalanceAmountTextBox: Locator;
  OCRemainingBalance: Locator;

  PaymentTypeDownArrow: Locator;
  PaymentTypeDownArrowOrder: Locator;
  PaymentTypeDownArrowOrderBasis: Locator;
  Layout2PaymentTypeDownArrow: Locator;

  PaymentTypelength: Locator;
  PaymentTypeLength1: Locator;
  PaymentTypelength2: Locator;
  PaymentTypelength3: Locator;
  PaymentTypeDropDownData2: Locator;

  AppliedPayment: Locator;
  AppliedPaymentB1: Locator;
  AppliedPayment2: Locator;
  AppliedPayment3: Locator;
  AppliedPayment4: Locator;
  AppliedPayment5: Locator;

  RemainingBalance: Locator;

  MultipaymentApplyButton: Locator;
  BillingApplyButton: Locator;
  coopApplyButton: Locator;
  creditcardApplyButton: Locator;

  CreditCardRadiOButton: Locator;

  BillingPayment: Locator;
  PaymentValue: Locator;
  PONumber: Locator;

  COOPPayment: Locator;
  CreditCardPayment: Locator;

  CreditCardDown: Locator;
  CreditCardDownC: Locator;
  AuthAndChrgLaterRadioButton: Locator;

  CreditCardTypeList: Locator;
  CreditCardNumber: Locator;
  CreditCardNameOnCard: Locator;
  CreditCardLastNameOnCard: Locator;
  CreditCardCVVNumber: Locator;
  CreditCardLastName: Locator;

  AgreementCheck: Locator;
  AgreementCheck1: Locator;
  SubmitOrder: Locator;

  ErrorMsg: Locator;

  CostCenterDropDown: Locator;
  CostCenterDropDownValue: Locator;
  CostCenterTag: Locator;

  Gen5logout: Locator;
  MyAccountMenu: Locator;
  Alogout: Locator;

  SubtotalOs: Locator;
  SubtotalOsB1: Locator;
  ShippingOs: Locator;
  HandlingFeeOs: Locator;
  TaxPercentageOs: Locator;
  TaxPercentageOsB1: Locator;
  TaxAmountOs: Locator;
  TaxAmountOsB1: Locator;
  TotalOs: Locator;
  TotalOsB1: Locator;

  vieworderdeatil: Locator;
  APvieworderdeatil: Locator;

   // Order Info
  OrderInfoSubTotal: Locator;
  OrderInfoAddOnPrice: Locator;
  OrderInfoDiscount: Locator;
  OrderInfoPromotionDiscount: Locator;
  OrderInfoShipping: Locator;
  OrderInfoShippingHandling: Locator;
  OrderInfoPostage: Locator;
  OrderInfoTax: Locator;
  OrderInfoTaxB1: Locator;
  OrderInfoTotal: Locator;
  OrderInfoTotalB1: Locator;

  // Product Summary
  ProductSubTotal: Locator;
  ProductSubTotalB1: Locator;
  ProductSubTotalB2: Locator;

  ProductAddOnPrice: Locator;
  ProductAddOnPriceB1: Locator;
  ProductAddOnPriceB2: Locator;

  ProductDiscount: Locator;
  ProductDiscountB1: Locator;
  ProductDiscountB2: Locator;

  ProductQuantity: Locator;

  VoProductItemPrice: Locator;
  VoProductItemPriceB1: Locator;
  VoProductItemPriceB2: Locator;

  VoProductPostagePrice: Locator;
  voshipping: Locator;

  // User View Orders
  GetOrderNumber: Locator;
  UserBackToHomeLayout1: Locator;

  // Approver
  ApproverOrders: Locator;
  ApproverOverview: Locator;
  ApproverSearchOrder: Locator;

  // AP View Orders
  APOrderInfoSubTotal: Locator;
  APOrderInfoAddOnPrice: Locator;
  APOrderInfoDiscount: Locator;
  APOrderInfoPromotionDiscount: Locator;
  APOrderInfoShipping: Locator;
  APOrderInfoShippingHandling: Locator;
  APOrderInfoPostage: Locator;
  APOrderInfoTax: Locator;
  APOrderInfoTotal: Locator;

  APProductSubTotal: Locator;
  APProductSubTotal1: Locator;
  APProductAddOnPrice: Locator;
  APProductQuantity: Locator;
  APVoProductItemPrice: Locator;
  APvoshipping: Locator;

  // Reports
  UserReportsLinkLayout1: Locator;
  UserViewOrderImageIconLayout1: Locator;
  OrderNumberIcon: Locator;
  

  constructor(private page: Page) {
    this.userName = this.page.locator("//*[@id='username']");
    this.password = this.page.locator("//*[@id='password']");
    this.loginButton = this.page.locator("//button[@class='login-submit']");
    this.forgetPassword = this.page.locator("#lnkForgotPassword");
    this.adminHomeLink = this.page.locator("//a[@href='/admin']");
    this.settings = this.page.locator("//a[@href='/admin/settings']");
    this.generalSettings = this.page.locator("//h3[normalize-space()='General Settings']");
    this.shippingSettings = this.page.locator("//h3[normalize-space()='Shipping']");
    this.paymentSettings = this.page.locator("//h3[normalize-space()='Payment Settings']");
    this.taxSettings = this.page.locator("//h3[normalize-space()='Taxes']");
    this.fulfillmentLocationsSettings = this.page.locator("//h3[normalize-space()='Fulfillment Locations']");
    this.collapseAll = this.page.locator("//button[normalize-space()='Collapse All']");
    this.settingsSave = this.page.locator("//button[normalize-space()='Save']");

    this.settingsBack = this.page.locator("//a[normalize-space()='Settings']");
    this.GeneralsettingsBack=this.page.locator("button:has(svg.lucide-arrow-left)");
    this.settingAccounting = this.page.locator("//h3[normalize-space()='Accounting']");
    this.taxEnabled = this.page.locator("(//input[@type='checkbox'])[3]");
    this.taxProviderDropDown = this.page.locator("(//*[name()='svg'][@class='css-8mmkcg'])[4]");
    this.taxProviderList = this.page.locator("//div[@role='listbox']//div[@role='option']//span");
    this.selectedTaxProvider = this.page.locator("(//div[@class='css-19bb58m'])[1]");
    this.enablePromotionsOrDiscounts = this.page.locator("(//input[@type='checkbox'])[5]");
    this.currencyDecimalDropdown = this.page.locator("(//div[@class='css-7w0czw'])[1]");
    this.weightDecimalDropdown = this.page.locator("(//div[@class='css-7w0czw'])[2]");
    this.orderAmountDecimal = this.page.locator("(//div[@class='css-7w0czw'])[3]");
    this.shippingIsTaxable = this.page.locator("(//input[@type='checkbox'])[1]");
    this.settingOrderManagement = this.page.locator("//h3[normalize-space()='Order Management']");
    this.enableZeroAmountOrder = this.page.locator("(//input[@type='checkbox'])[4]");
    this.showBillingAddressToZeroAmount = this.page.locator("(//input[@type='checkbox'])[5]");
    this.enableWeightPackage = this.page.locator("(//input[@type='checkbox'])[1]");
    this.orderShippingHandlingFee = this.page.locator("(//input[@type='checkbox'])[2]");
    this.feeEnterTextBox = this.page.locator("//input[@placeholder='Enter fee amount']");
    this.upsDropdown = this.page.locator("(//*[name()='svg'][@class='lucide lucide-chevron-right'])[2]");
    this.upsNextDaySelectBox = this.page.locator("(//input[@type='checkbox'])[7]");
    this.upsShippingSelectBox = this.page.locator("//input[@title='Select All']");
    this.uspsDropdown = this.page.locator("(//*[name()='svg'][@class='lucide lucide-chevron-right'])[3]");
    this.uspsShippingSelectBox = this.page.locator("//input[@title='Select All']");
    this.uspsPrioritySelectBox = this.page.locator("(//input[@type='checkbox'])[7]");
    this.shippingBasis = this.page.locator("(//div[@aria-hidden='true'])[1]");
    this.shippingPriceBasis = this.page.locator("(//div[@aria-hidden='true'])[2]");
    this.defaultLocation = this.page.locator("(//div[@aria-hidden='true'])[3]");
    this.defaultPackageWeight = this.page.locator("(//div[@aria-hidden='true'])[4]");
     // Payment Settings
    this.billingCheckBox = this.page.locator("(//input[@type='checkbox'])[1]");
    this.billingSubOption = this.page.locator("//input[@name='BILLING']");

    this.coOpFund = this.page.locator("(//input[@type='checkbox'])[5]");
    this.coopFundSubOption = this.page.locator("//input[@name='COOP_FUND' and @value='399618']");
    this.moneyOnAccountSQL = this.page.locator("//input[@name='COOP_FUND' and @value='400420']");
    this.cffifo = this.page.locator("(//input[@name='coopfundUsageType'])[1]");
    this.cfExpiryDate = this.page.locator("(//input[@name='coopfundUsageType'])[2]");

    this.creditCardStatus = this.page.locator("(//input[@type='checkbox'])[2]");
    this.ccAutoNet = this.page.locator("//span[normalize-space()='Authorize.Net']");
    this.ccBrainTree = this.page.locator("//span[normalize-space()='Braintree']");
    this.ccPayPal = this.page.locator("//span[normalize-space()='PayPal']");

    this.ccOnly = this.page.locator("//span[normalize-space()='Authorize Only']");
    this.ccACap = this.page.locator("//span[normalize-space()='Authorize And Capture']");
    this.ccChargeLater = this.page.locator("//span[normalize-space()='Authorize And Charge Later']");

    this.giftCardStatus = this.page.locator("(//input[@type='checkbox'])[3]");
    this.giftCardSQLRadioButton = this.page.locator("//span[normalize-space()='Gift Card SQL']");

    this.costCenterStatus = this.page.locator("(//input[@type='checkbox'])[8]");
    this.displayAllCostCenterYes = this.page.locator("(//input[@type='checkbox'])[9]");

    this.shipAddSameAsBill = this.page.locator("(//input[@type='checkbox'])[7]");

    // Products
    this.product = this.page.locator("//span[normalize-space()='Products']");
    this.promotionsIconL1 = this.page.locator("//a[normalize-space()='Promotions']");

    this.productsOverview = this.page.locator("//a[normalize-space()='Overview']");
    this.productsSearchBox = this.page.locator("//input[@placeholder='Search Product...']");
    this.editLink = this.page.locator("//button[@title='Edit']//*[name()='svg']");
    this.productStatus = this.page.locator("//div[@class='status-control']//label//input[@type='checkbox']");
    this.productAlertOK = this.page.locator("//button[normalize-space()='Yes']");
    this.prodPricing = this.page.locator("//h3[normalize-space()='Pricing']");
    this.productCodeTextBox = this.page.locator("//input[@class='custom-input' and @placeholder='Code']");
    this.basePriceTextBoxDynamic = this.page.locator("//input[@placeholder='Minimum Price']");
    this.productInfoSave = this.page.locator("//span[normalize-space()='Save']");
    this.taxExemptCheckBox = this.page.locator("(//input[@type='checkbox'])[2]");
    this.downloadPrice = this.page.locator("//*[@id='root']/div/div[2]/main/div/div/div[3]/div[2]/div[6]/div[2]/div/div[1]/div[3]/div/div[2]/input");

    // Pricing
    this.pricingIcon = this.page.locator("//a[normalize-space()='Pricing']");
    this.pricingSearchBox = this.page.locator("//input[@placeholder='Search Pricing...']");
    this.priceDetailsLink = this.page.locator("(//*[name()='svg'][@class='lucide lucide-list icon-sm'])[1]");
    this.priceEditLink = this.page.locator("//button[@class='text-primary focus-ring mr-4']//*[name()='svg']");
    this.priceEnterTextBox = this.page.locator("//input[@placeholder='Unit Price']");
    this.priceMinimumQuantity = this.page.locator("//input[@placeholder='Minimum Quantity']");
    this.priceTypeDropDown = this.page.locator("(//div[@class='css-oj4vjh-indicatorContainer'])[1]");
    this.weightEnterTextBox = this.page.locator("//input[@placeholder='Shipping Weight']");
    this.shippingTypeDropDown = this.page.locator("(//div[@class='css-oj4vjh-indicatorContainer'])[2]");
    this.selectShippingDropDown = this.page.locator("(//div[@class='css-19bb58m'])[2]");
    this.priceDetailsSaveButton = this.page.locator("//button[normalize-space()='Save']");

    // Postage
    this.postageIcon = this.page.locator("//a[normalize-space()='PostagePricing']");
    this.postageSearch = this.page.locator("//input[@placeholder='Search Postage Pricing...']");
    this.postageEditLink = this.page.locator("//button[@title='Edit Field']");
    this.postagePrice = this.page.locator("//input[@placeholder='Per Piece Price']");
    this.minimumQuantity = this.page.locator("//div[3]//input[1]");
    this.postagePriceSave = this.page.locator("//button[normalize-space()='Save']");

    // Promotions
    this.promotionsSearch = this.page.locator("//input[@placeholder='Search Promotion...']");
    this.promotionsEdit = this.page.locator("//button[@title='Edit']//*[name()='svg']");
    this.promotionDiscountToggle = this.page.locator("//input[@id='Discount']");
    this.promotionDiscountActive = this.page.locator("(//input[@type='checkbox'])[2]");
    this.promotionValue = this.page.locator("//input[@placeholder='value']");
    this.promotionName = this.page.locator("//input[@name='promotionName']");
    this.promotionSave = this.page.locator("//button[normalize-space()='Save']");
    this.promotionCouponValue = this.page.locator("//input[@type='number' and contains(@class,'custom-input')]");

    // Taxes
    this.taxEditLink = this.page.locator("//*[@id='root']/div/div[2]/main/div/div/div[3]/div[2]/div[1]/table/tbody/tr/td[9]/div/button[1]");
    this.taxValue = this.page.locator("//input[@placeholder='Tax Percentage']");
    this.taxSaveButton = this.page.locator("//button[@title='Save Tax Rate']//*[name()='svg']");

    // Fulfillment
    this.fullFillmentEdit = this.page.locator("//button[@title='Edit']");
    this.shippingHandlingEdit = this.page.locator("//input[@placeholder='Shipping/Handling Fee']");
    this.shippingMarkupEdit = this.page.locator("//input[@placeholder='Shipping Markup Fee']");
    this.shippingDropDown = this.page.locator("(//div[@aria-hidden='true'])[1]");
    this.markupDropDown = this.page.locator("(//div[@aria-hidden='true'])[2]");
    this.fullfillmentSave = this.page.locator("//button[normalize-space()='Save']");

    // Login
    this.username = this.page.locator("//input[@id='username']");
    this.pwd = this.page.locator("//input[@id='password']");
    this.loginBtn = this.page.locator("#btnLogin");
    this.userLoginButton = this.page.locator("//button[normalize-space()='Login']");

    this.menuBar = this.page.locator("//i[@class='las la-2x la-bars']");
    this.categories = this.page.locator("//p[normalize-space()='Categories']");
    this.dynamicCategories = this.page.locator("//p[normalize-space()='Xmpie_Ship']");

    this.homeImageL1 = this.page.locator("//img[contains(@src,'image_a.jpg')]");
    this.dynamicPrintNameL1 = this.page.locator("//h3[normalize-space()='Dynamic xmpie_AT']");
    this.dynamicEmailNameL1 = this.page.locator("//a[@title='Dynamic Email']");
    this.staticPrintNameL1 = this.page.locator("//a[@title='Static Print']");
    this.staticInventoryNameL1 = this.page.locator("//h3[normalize-space()='Static Inventory']");
    this.broadcastNameL1 = this.page.locator("//a[@title='Broadcast']");

    this.dynamicPrintSelect = this.page.locator("(//button[contains(text(),'Select')])[21]");
    this.productClose = this.page.locator("//div[@id='divQuickView']/div[3]/a");
    this.next1 = this.page.locator("//button[normalize-space()='Next']");
     // Ship to my address
    this.shipToMyAddress = this.page.locator("//button[normalize-space()='Ship to My address']");
    this.shipToMyAddressDownload = this.page.locator("#rdbShipToItemProcessType_2");
    this.shipToMyAddressDownLoadPrint = this.page.locator("#rdbShipToItemProcessType_3");
    this.quantity = this.page.locator("//input[@value='1']");
    this.shippingRefresh = this.page.locator("//*[@aria-owns='ddlShipping_listbox']/span/span");
    this.phoneTextBox = this.page.locator("//input[starts-with(@id, 'SHIP_CF_PHONE-')]");
    this.shippingMethodsLink = this.page.locator("#lnkShippingMethods");
    this.multiShippingMethodsLink = this.page.locator("#lnkMultiShipMethods");
    this.shippingSelect = this.page.locator("//*[@id='ddlShipping_listbox']/li[2]");
    this.selectedShippingValue = this.page.locator("//*[@aria-owns='ddlShipping_listbox']/span/span");
    this.orderBaseSelectedShippingValue = this.page.locator("//*[@id='shippingFieldSet']/div/span/span/span");
    this.orderBaseSelectedShippingValueL1 = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[2]/div/div[4]/p[2]");
    this.upsShippingMethod = this.page.locator("//*[@id='ddlShipping_listbox']/li[5]");
    this.uspsShippingMethod = this.page.locator("//*[@id='ddlShipping_listbox']/li[5]");

    // Download
    this.download = this.page.locator("//button[normalize-space()='Download']");

    // Select list details
    this.listSearchBox = this.page.locator("//button[@class='sc-eCYdqJ sc-jSMfEi eeDYvB eEKBuT']");
    this.listCheckbox = this.page.locator("//input[@value='0']");
    this.dropshipmentWithList = this.page.locator("#DeliveryMode_SHIPMENT_WITH_LIST");
    this.continueSelectList = this.page.locator("//button[normalize-space()='Next']");

    // View Summary Page
    this.addonPrice = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[5]/p[2]");
    this.addonPriceB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[5]/p[2]");
    this.userAddonCheckbox = this.page.locator("//span[normalize-space()='Addon 1']");
    this.userAddonCheckBoxDSWL = this.page.locator("//input[starts-with(@id, 'chkAttributeId-')]");
    this.userAddonSelectList = this.page.locator("//div[@id='divAccuItemDetails']/li[6]/select");

    this.vstQuantity = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[1]/p[2]");
    this.vstQuantityB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[1]/p[2]");
    this.vstQuantityB2 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[1]/div[2]/p[2]");
    this.layout2VSQuantity = this.page.locator("#lblTotalQuantity");

    this.vsItemPrice = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[2]/p[2]");
    this.vsItemPriceB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[2]/p[2]");
    this.vsSubTotal = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[3]/p[2]");
    this.vsSubTotalB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[3]/p[2]");
    this.vsSubTotalB2 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[2]/div[2]/p[2]");

    this.vsDownload = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[2]/div[3]/p[2]");
    this.vsDiscountApplied = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[4]/p[2]");
    this.vsDiscountAppliedB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[4]/p[2]");
    this.vsDiscountAppliedB2 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[2]/div[4]/p[2]");

    this.vsDiscountPercent = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[4]/p[2]");
    this.layout2VSDiscountPercent = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[4]/p[2]");
    this.layout2VSDiscountPercentB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[2]/div[4]/p[2]");
    this.layout2VSDiscountPercent1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[4]/p[2]");

    this.vsAddonOs = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[5]/p[2]");
    this.vsAddonOsB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[5]/p[2]");
    this.vsPostagePrice = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[6]/p[2]");

    this.vsDownloadPrice = this.page.locator("//small[starts-with(@id, 'lblDownloadPrice')]");
    this.vsLayout2DownloadPrice = this.page.locator("(//label[@id='lblDownloadPrice'])[2]");
    this.vsLayout1DownloadPrice = this.page.locator("//label[starts-with(@id, 'lblDownloadPrice')]");

    this.vsTotalPrice = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[3]/div[7]/p[2]");
    this.vsTotalPriceB1 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[4]/div[8]/p[2]");
    this.vsTotalPriceB2 = this.page.locator("//*[@id='view-summary-step-right-content-wrapper']/div[2]/div[6]/p[2]");

    this.viewSummaryData = this.page.locator("//label[@id='lblDiscountValue']/preceding-sibling::span");

    // Shopping Cart
    this.sCartQuantity = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[1]/div/table/tbody/tr[1]/td[2]");
    this.sCartItemPrice = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[1]/div/table/tbody/tr[1]/td[3]");
    this.sCartAmount = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[1]/div/table/tbody/tr[1]/td[3]");
    this.sCartTotal = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/p[2]");

    
    // Promotions / cart conditions
    this.sCartDownLoadAmountOFF = this.page.locator("//table/tbody/tr/td[8]");
    this.sCartAmountOFF = this.page.locator("//table/tbody/tr/td[9]");
    this.sCartDownLoadAmountOFF1 = this.page.locator("//td[8]/div");
    this.sCartAmountOFF1 = this.page.locator("//td[9]/div");
    this.sCartLandingDownLoadAmountOFF1 = this.page.locator("//td[8]/div[2]");
    this.sCartLandingAmountOFF1 = this.page.locator("//td[9]/div[2]");

    this.addToCart = this.page.locator("//button[normalize-space()='Add to cart']");
    this.checkout = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[2]/button");
    this.vsPageProof = this.page.locator("#frmProof");

    this.shoppingCartLinkC = this.page.locator("//i[@class='las la-2x la-shopping-cart']");
    this.continueShoppingLinkC = this.page.locator("//a[starts-with(@id, 'lnkContinueShopping')]");
    this.errorMsgInShoppingCart = this.page.locator("//p[normalize-space()='Sorry, the shopping cart is empty!']");
    this.orgUnitName = this.page.locator("//a[@class='sc-jdAMXn geUmcJ']//img[@alt='No image']");

    this.emptyCartLinkC = this.page.locator("//button[normalize-space()='Empty cart']");
    this.emptyCartConfirmOKButton = this.page.locator("//button[normalize-space()='Confirm']");

    // Address (readonly)
    this.shippingAddressValueRO = this.page.locator("//div[@class='sc-hhgfTD lecFD']//div[2]//div[2]//p[1]");
    this.billingAddressValueRO = this.page.locator("//*[@id='layout-container']/div[2]/div/div/div/div[2]/div[1]/div/div[2]/div[3]/div[2]/p");
    this.shippingAddressValueRO1 = this.page.locator("//*[@id='layout-container']/div[2]/div/div/div/div[2]/div[1]/div/div[2]/div[3]/div[2]/p[1]");
    this.billingAddressValueRO1 = this.page.locator("//*[@id='layout-container']/div[2]/div/div/div/div[2]/div[1]/div/div[2]/div[4]/div[2]/p");

    // Checkout grid
    this.orderCheckoutGridQuantity = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div/div[1]/div[2]/div/div[2]/p[1]");
    this.orderCheckoutGridItemPrice = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div/div[1]/div[2]/div/div[2]/p[2]");
    this.orderCheckoutGridDiscount = this.page.locator("//table/tbody/tr/td[8]");
    this.orderCheckoutGridPostage = this.page.locator("//table/tbody/tr/td[9]");
    this.orderCheckoutGridAmount = this.page.locator("//table/tbody/tr/td[10]");

    this.orderCheckOutGridDownloadItemPrice = this.page.locator("//table/tbody/tr/td[4]");
    this.orderCheckOutGridDownloadDiscount = this.page.locator("//table/tbody/tr/td[6]");
    this.orderCheckOutGridShippingOrPostageBroadCast = this.page.locator("//table/tbody/tr/td[7]");
    this.orderCheckOutGridDownloadAmount = this.page.locator("//table/tbody/tr/td[10]");
    this.orderCheckOutGridDownloadAmountS = this.page.locator("//table/tbody/tr/td[10]");

    this.orderCheckOutGridOrderBaseAmounto = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div/div[1]/div[2]/div/div[2]/p[3]");
    this.orderCheckoutGridAmounto = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div/div[1]/div[2]/div/div[2]/p[3]");
    this.orderCheckoutGridQuantitys = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div/div[1]/div[2]/div/div[2]/p[1]");

    // Checkout page navigation
    this.savedShipToMyAddress = this.page.locator("//a[@href='#SavedShipToMyAddress']");
    this.multipleShipping = this.page.locator("//a[@id='a_MultipleShipping']");
    this.addNewSplitShipAddress = this.page.locator("//a[@href='#SavedShipToMyAddress']");
    this.rdbtnShippingContact = this.page.locator("//input[@name='rdbtn_ShippingContact'][1]");

    this.sameAsBillAddStatus = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/label/div");
    this.shipAddSameAsBillUnCheckbox = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/label/div/input");
    this.billingAddressValue = this.page.locator("//*[@id='layout-container']/div[2]/div/div/div/div[2]/div[1]/div[2]/div/div");
    this.shippingAddressValue = this.page.locator("//*[@id='layout-container']/div[2]/div/div/div/div[2]/div[1]/div[2]/div[1]/div[2]/div/div/div[1]/div[1]/div/div");
    this.shippingAddressSelectLink = this.page.locator("#lnkSelectShippingAddress");

    // Split shipping
    this.splitShipAddress1 = this.page.locator("#SplitSHIPINFO_ADDRESS1");
    this.splitShipCity = this.page.locator("#SplitSHIPINFO_CITY");
    this.splitShipZip = this.page.locator("#SplitSHIPINFO_ZIP");
    this.splitShipCountryDDL = this.page.locator(".//*[@id='Contact_4']/div[2]/span/span/span[1]");
    this.splitShipStateDDL = this.page.locator(".//*[@id='Contact_3']/div[2]/span/span/span[1]");
    this.splitShipAddressSave = this.page.locator("//input[@name='chkSplitShipToMyaddress']");
    this.saveAddress = this.page.locator("//button[@name='btnAddNewSave']");
    this.splitQuantity = this.page.locator("//input[@placeholder='Quantity']");
    this.shippingDropdown = this.page.locator("//*[@id='divSplitShipEdit']/div[1]/div[1]/span/span/span[1]");
    this.btnSelectedAddresses = this.page.locator("#btnSelectedAddresses");
    this.selectedAddresses = this.page.locator("#btnGlobalShipAddSave");

    // View orders
    this.userViewOrdersShippingDetailsLink = this.page.locator("//a[contains(text(),'Shipping Details')]");
    this.userViewOrdersShippingDetailsPopUpOK = this.page.locator("#btnOrderShippingOk");
    this.userViewOrdersBillingAddress = this.page.locator("#orderDetailsSection");
    this.userViewOrdersShippingAddress = this.page.locator("//div[@id='divOrderShipping']/div[2]");
    this.userViewOrdersShippingAddressL1 = this.page.locator("//div[@id='divOrderShipping']/div/div/div/div[2]");

    // Billing popup
    this.billingEditLink = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/div/button");
    this.billingPopAdd1TextBox = this.page.locator("//div[@id='Contact_0']/input");
    this.billingPopAdd2TextBox = this.page.locator("//div[@id='Contact_1']/input");
    this.billingPopAdd1TextBoxL1 = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/form/div[1]/div[1]/div[2]/input");
    this.billingPopAdd2TextBoxL1 = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/form/div[1]/div[2]/div[2]/input");
    this.billingPopAdd3TextBoxL1 = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/form/div[1]/div[3]/div[2]/input");

    this.billingPopSaveButton = this.page.locator("//button[normalize-space()='Confirm']");
    this.billingPopCancelButton = this.page.locator("#lnkBillingAddressClose");

    // Shipping popup
    this.shippingEditLink = this.page.locator("//span[normalize-space()='New address']");
    this.shippingPopAdd1TextBox = this.page.locator("//div[@id='Contact_0']/input");
    this.shippingPopAdd2TextBox = this.page.locator("//div[@id='Contact_1']/input");
    this.shippingPopZipTextBox = this.page.locator("//div[@id='Contact_5']/input");
    this.shippingPopStateDropdownL1 = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/div[1]/form/div[1]/div[4]/div[2]/div/div/div/div[1]");
    this.shippingPopStateDropdown = this.page.locator("//div[@id='Contact_3']/span/span/span");
    this.shippingPopCountryDropdownL1 = this.page.locator("//*[@id='layout-component-wrapper']/div/div[2]/div/div/div/div[2]/div[1]/div[2]/div[1]/form/div[1]/div[5]/div[2]/div/div/div/div[1]/div");

     // Split Ship
    this.ShipToMyAddress_splitship = page.locator("#a_SingleShipping");
    this.ShippingRefresh_splitship = page.locator("//div[@id='divShippingMethods']/span/span/span");
    this.ShippingSelect_splitship = page.locator("//ul[@id='ddlShippingMethods_listbox']/li[2]");
    this.SelectedShippingValue_splitship = page.locator("//div[@id='divShippingMethods']/span/span/span");

    this.ShippingPopZipTextBoxL1 = page.locator("//*[@id='layout-component-wrapper']//input[contains(@id,'ZIP')]");
    this.ShippingPopAdd1TextBoxL1 = page.locator("//*[@id='layout-component-wrapper']//input[1]");
    this.ShippingPopAdd2TextBoxL1 = page.locator("//*[@id='layout-component-wrapper']//input[2]");
    this.ShippingPopAdd3TextBoxL1 = page.locator("//*[@id='layout-component-wrapper']//input[3]");

    this.ShippingPopSaveButton = page.locator("//button[normalize-space()='Confirm']");
    this.ShippingPopCancelButton = page.locator("#lnkShippingAddressClose");

    this.ordershipping = page.locator("//span[normalize-space()='shipping_AT']");
    this.ordershippingmethodselection = page.locator("//*[@id='ddlShippingMethods_listbox']/li[3]");

    this.ShippingDetailsToNext = page.locator("//button[normalize-space()='Next']");
    this.BillingDetailsToNext = page.locator("//button[normalize-space()='Next']");

    this.OCHandilingfee = page.locator("//p[contains(text(),'Handling')]");
    this.OPhandilingfee = page.locator("//p[contains(text(),'Handling')]");

    this.PromotionCodeTextBox = page.locator("//input[@placeholder='Promotion code']");
    this.PromotionApplyButton = page.locator("//button[normalize-space()='Apply']");

    this.OCSubTotal = page.locator("//p[contains(@id,'SubTotal')]");
    this.OCPromotionDiscount = page.locator("//p[contains(@id,'Discount')]");
    this.OCShippingPrice = page.locator("#lblShippingPrice");

    this.OCTaxPercentage = page.locator("//p[contains(text(),'Tax')]");
    this.OCTaxPercentageB1 = page.locator("//p[contains(text(),'Tax')]");

    this.OCTaxAmount = page.locator("//p[contains(text(),'Tax')]");
    this.OCTaxAmountB1 = page.locator("//p[contains(text(),'Tax')]");

    this.OCTotal = page.locator("//p[contains(text(),'Total')]");
    this.OCTotalB1 = page.locator("//p[contains(text(),'Total')]");

    this.OCTotalShippingPrice = page.locator("//p[contains(text(),'Shipping')]");

    this.OCBalanceAmountTextBox = page.locator("#txtBalanceAmount");
    this.OCRemainingBalance = page.locator("#lblRemaingBalance");

    this.PaymentTypeDownArrow = page.locator("//*[@aria-owns='ddlPaymentType_listbox']/span/span");
    this.PaymentTypeDownArrowOrder = page.locator("//*[@aria-owns='ddlPaymentType_listbox']/span/span");
    this.PaymentTypeDownArrowOrderBasis = page.locator("//div[@id='divPayment']/span/span/span[2]/span");
    this.Layout2PaymentTypeDownArrow = page.locator("//div[@id='divPayment']/span/span/span/span[2]/span");

    this.PaymentTypelength = page.locator("#ddlPaymentType-list");
    this.PaymentTypeLength1 = page.locator("//ul[@id='ddlPaymentType_listbox']/li[2]");

    this.PaymentTypeDropDownData2 = page.locator("(//ul[@id='ddlPaymentType_listbox'])[2]");

    this.AppliedPayment = page.locator("//p[contains(text(),'Applied')]");
    this.AppliedPaymentB1 = page.locator("//p[contains(text(),'Applied')]");

    this.AppliedPayment2 = page.locator("//table[@id='GrayGrid']/tbody/tr[3]/td[4]");
    this.AppliedPayment3 = page.locator("//table[@id='GrayGrid']/tbody/tr[4]/td[4]");
    this.AppliedPayment4 = page.locator("//table[@id='GrayGrid']/tbody/tr[5]/td[4]");
    this.AppliedPayment5 = page.locator("//table[@id='GrayGrid']/tbody/tr[6]/td[4]");

    this.RemainingBalance = page.locator("#lblRemaingBalance");

    this.MultipaymentApplyButton = page.locator("//button[normalize-space()='Confirm']");
    this.BillingApplyButton = page.locator("//button[normalize-space()='Confirm']");
    this.coopApplyButton = page.locator("//button[normalize-space()='Confirm']");
    this.creditcardApplyButton = page.locator("//button[normalize-space()='Confirm']");

    this.CreditCardRadiOButton = page.locator("//input[starts-with(@id,'rdo_SaveCard_')]");

    this.BillingPayment = page.locator("//span[normalize-space()='Monthly billing']");
    this.PaymentValue = page.locator("//input[@type='text']");
    this.PONumber = page.locator("input[name*='PO']");

    this.COOPPayment = page.locator("//span[normalize-space()='Co-Op fund']");
    this.CreditCardPayment = page.locator("//p[normalize-space()='Credit card']");

    this.CreditCardDown = page.locator("//*[@aria-owns='ddlCreditCardTypes_listbox']/span/span[2]");
    this.CreditCardDownC = page.locator("//div[@id='divCardPayment']//span");

    this.AuthAndChrgLaterRadioButton = page.locator("//input[starts-with(@id,'rdo_SaveCard_')]");

    this.CreditCardTypeList = page.locator("//span[contains(@id,'CreditCard')]");
    this.CreditCardNumber = page.locator("input[name*='CardNumber']");
    this.CreditCardNameOnCard = page.locator("input[name*='FirstName']");
    this.CreditCardLastNameOnCard = page.locator("#CCLastName");
    this.CreditCardCVVNumber = page.locator("input[name*='CVV']");
    this.CreditCardLastName = page.locator("input[name*='LastName']");

    this.AgreementCheck = page.locator("input[type='checkbox']");
    this.AgreementCheck1 = page.locator("#divAppEditMessage input");

    this.SubmitOrder = page.locator("//button[normalize-space()='Submit']");

    this.ErrorMsg = page.locator("#lblErrorMessage");

    this.CostCenterDropDown = page.locator("//*[@aria-owns='ddlCostCenter_listbox']/span");
    this.CostCenterDropDownValue = page.locator("//*[@id='ddlCostCenter_listbox']/li[2]");
    this.CostCenterTag = page.locator("//p[normalize-space()='Cost center']");

    this.Gen5logout = page.locator("//i[@title='Log out']");
    this.MyAccountMenu = page.locator("#user-menu");
    this.Alogout = page.locator("//span[normalize-space()='Log out']");

    this.SubtotalOs = page.locator("//p[contains(text(),'Subtotal')]");
    this.SubtotalOsB1 = page.locator("//p[contains(text(),'Subtotal')]");
    this.ShippingOs = page.locator("//p[contains(text(),'Shipping')]");
    this.HandlingFeeOs = page.locator("//p[contains(text(),'Handling')]");
    this.TaxPercentageOs = page.locator("//p[contains(text(),'Tax')]");
    this.TaxPercentageOsB1 = page.locator("//p[contains(text(),'Tax')]");
    this.TaxAmountOs = page.locator("//p[contains(text(),'Tax')]");
    this.TaxAmountOsB1 = page.locator("//p[contains(text(),'Tax')]");
    this.TotalOs = page.locator("//p[contains(text(),'Total')]");
    this.TotalOsB1 = page.locator("//p[contains(text(),'Total')]");

    this.vieworderdeatil = page.locator("//table//tr//td[1]");
    this.APvieworderdeatil = page.locator("//table//tr//td[2]");

     // Order Info
    this.OrderInfoSubTotal = page.locator("//*[@id='layout-container']//div[5]//div[2]//p[2]");
    this.OrderInfoAddOnPrice = page.locator("//*[@id='layout-container']//div[3]//p[2]");
    this.OrderInfoDiscount = page.locator("//*[@id='layout-container']//div[4]//p[2]");
    this.OrderInfoPromotionDiscount = page.locator("//*[@id='layout-container']//div[5]//p[2]");
    this.OrderInfoShipping = page.locator("//*[@id='layout-container']//div[5]//p[2]");
    this.OrderInfoShippingHandling = page.locator("//*[@id='layout-container']//div[6]//p[2]");
    this.OrderInfoPostage = page.locator("//*[@id='layout-container']//div[8]//p[2]");
    this.OrderInfoTax = page.locator("//*[@id='layout-container']//div[9]//p[2]");
    this.OrderInfoTaxB1 = page.locator("//*[@id='layout-container']//div[8]//p[2]");
    this.OrderInfoTotal = page.locator("//*[@id='layout-container']//div[10]//p[2]");
    this.OrderInfoTotalB1 = page.locator("//*[@id='layout-container']//div[9]//p[2]");

    // Product Summary
    this.ProductSubTotal = page.locator("//*[@id='layout-container']//div[9]//p[2]");
    this.ProductSubTotalB1 = page.locator("//*[@id='layout-container']//div[10]//p[2]");
    this.ProductSubTotalB2 = page.locator("//*[@id='layout-container']//div[12]//p[2]");

    this.ProductAddOnPrice = page.locator("//*[@id='layout-container']//div[7]//p[2]");
    this.ProductAddOnPriceB1 = page.locator("//*[@id='layout-container']//div[8]//p[2]");
    this.ProductAddOnPriceB2 = page.locator("//*[@id='layout-container']//div[10]//p[2]");

    this.ProductDiscount = page.locator("//*[@id='layout-container']//div[8]//p[2]");
    this.ProductDiscountB1 = page.locator("//*[@id='layout-container']//div[9]//p[2]");
    this.ProductDiscountB2 = page.locator("//*[@id='layout-container']//div[11]//p[2]");

    this.ProductQuantity = page.locator("//*[@id='layout-container']//div[2]//p[2]");

    this.VoProductItemPrice = page.locator("//*[@id='layout-container']//div[6]//p[2]");
    this.VoProductItemPriceB1 = page.locator("//*[@id='layout-container']//div[7]//p[2]");
    this.VoProductItemPriceB2 = page.locator("//*[@id='layout-container']//div[9]//p[2]");

    this.VoProductPostagePrice = page.locator("//*[@id='layout-container']//div[8]//p[2]");
    this.voshipping = page.locator("//*[@id='layout-container']//p[contains(text(),'Shipping')]");

    // User View Orders
    this.GetOrderNumber = page.locator("//*[@id='layout-container']//a");
    this.UserBackToHomeLayout1 = page.locator("//a//img[@alt='No image']");

    // Approver
    this.ApproverOrders = page.locator("//div[contains(@class,'flex')]");
    this.ApproverOverview = page.locator("//a[normalize-space()='Overview']");
    this.ApproverSearchOrder = page.locator("//input[@placeholder='Search Orders...']");

    // AP View Orders
    this.APOrderInfoSubTotal = page.locator("//dl/div[1]/dd");
    this.APOrderInfoAddOnPrice = page.locator("//dl/div[2]/dd");
    this.APOrderInfoDiscount = page.locator("//dl/div[3]/dd");
    this.APOrderInfoPromotionDiscount = page.locator("//dl/div[7]/dd");
    this.APOrderInfoShipping = page.locator("//dl/div[4]/dd");
    this.APOrderInfoShippingHandling = page.locator("//dl/div[5]/dd");
    this.APOrderInfoPostage = page.locator("//dl/div[7]/dd");
    this.APOrderInfoTax = page.locator("//dl/div[8]/dd");
    this.APOrderInfoTotal = page.locator("//dl/div[9]/dd");

    this.APProductSubTotal = page.locator("//dl/div[8]/dd");
    this.APProductSubTotal1 = page.locator("//dl/div[7]/dd");
    this.APProductAddOnPrice = page.locator("//dl/div[7]/dd");
    this.APProductQuantity = page.locator("//dl/div[2]/dd");
    this.APVoProductItemPrice = page.locator("//dl/div[6]/dd");
    this.APvoshipping = page.locator("//div[2]/dd");

    // Reports
    this.UserReportsLinkLayout1 = page.locator("//p[normalize-space()='Reports']");
    this.UserViewOrderImageIconLayout1 = page.locator("//header//ul//li//a//p");
    this.OrderNumberIcon = page.locator("//input[@placeholder='Search by order number']");
    
this.PaymentTypelength2 = this.page.locator("//ul[@id='ddlPaymentType_listbox']");
this.PaymentTypelength3 = this.page.locator("//ul[@id='ddlPaymentType_listbox']");
    
  }
}


