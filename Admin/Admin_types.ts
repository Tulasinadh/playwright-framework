export interface TestData {
  testId: number;

  parameters: string;
  productType: string;
  orderType: string;
  orderBase: string;

  paymentType: string;
  paymentSubOption: string;

  costCenter: 'YES' | 'NO';

  shippingIsTaxable: 'YES' | 'NO';
  shipAddSameAsBillAdd: 'YES' | 'NO';

  weightPerPackage: string;

  calculateTaxCondition: string;

  enablePromotionsOrDiscounts: 'ON' | 'OFF';
  enableZeroAmountOrder: 'YES' | 'NO';

  billingAddressForZeroAmount: 'YES' | 'NO';

  productBasePrice: number;
  quantity: number;

  productPricePP: number;
  productPriceFR: number;
  downloadPrice: number;

  subTotal: number;
  discPer: string;
  discount: number;
  discountCalculationFromSubTotal: number;

  addons: number;
  postage: number;

  totalPrice: number;

  promotionDiscPer: string;
  promotionCoupon: number;

  discountPrice: number;

  tax: number;

  priceAfterApplyingCoupon: number;
  priceAfterCalculatingTax: number;

  orderBaseShipping: number;
  total: number;

  decimalValue: number;
  weightDecimalValue: number;
  weightType: string;
  weightDecimalText: number;

  orderAmountValue: number;

  isShippingTaxable: 'YES' | 'NO';
  isPostageTaxable: 'YES' | 'NO';

  promotionDiscountAfterSubtractingFromSubtotal: number;

  shippingPricePerPiece: number;
  addonPricePerPiece: number;
  postagePricePerPiece: number;

  payment1Price: number;
  amtAfterPayment1: number;

  payment2Price: number;
  amtAfterPayment2: number;

  payment3Price: number;
  amtAfterPayment3: number;

  payment4Price: number;
  amtAfterPayment4: number;

  payment5Price: number;

  userOrderShippingHandlingFee: number;
  priceAfterApplyingHandlingFee: number;

  fullfilmentShippingOrHandlingFeeTypeAmountPercent: string;
  fullfilmentShippingMarkupFeeAmountPercentTypeAmount: string;

  fullfilmentShippingOrHandlingFee: number;
  fullfilmentShippingMarkupFee: number;

  priceAfterApplyingFulfillmentShippingMarkupFee: number;

  ifShippingaddressIseditble: 'YES' | 'NO';

  isTaxExempt: 'YES' | 'NO';

  zeroAmountorder: 'YES' | 'NO';

  orderTypeSplitShip: string;

  customrole: 'YES' | 'NO';
}

  export type DecimalSettingsData = Pick<
  TestData,
  | 'decimalValue'
  | 'orderAmountValue'
  | 'weightDecimalValue'
  | 'calculateTaxCondition'
  | 'isShippingTaxable'
  | 'enablePromotionsOrDiscounts'
  | 'enableZeroAmountOrder'
  | 'paymentType'
>;

export type ShippingSettingsData = Pick<
  TestData,
  | 'weightPerPackage'
  | 'weightType'
  | 'userOrderShippingHandlingFee'
  | 'orderBase'
  | 'orderType'
>;

export type PaymentSettingsData = Pick<
  TestData,
  | 'paymentType'
  | 'paymentSubOption'
  | 'costCenter'
  | 'shipAddSameAsBillAdd'
>;
export type ItemPriceData = Pick<
  TestData,
  | 'productPricePP'
  | 'productPriceFR'
  | 'weightType'
  | 'weightDecimalValue'
  | 'weightDecimalText'
  | 'quantity'
>;
export type BasePriceData = Pick<
  TestData,
  | 'productType'
  | 'productBasePrice'
  | 'downloadPrice'
  | 'isTaxExempt'

>;

export type DiscountData = Pick<
  TestData,
  | 'enablePromotionsOrDiscounts'
  | 'discPer'
  | 'discount'

>;

export type AddonData = Pick<
  TestData,
  | 'addons'
  | 'addonPricePerPiece'
>;

export type CouponCodePriceData = Pick<
  TestData,
  | 'enablePromotionsOrDiscounts'
  | 'promotionCoupon'
  | 'promotionDiscPer'
  | 'promotionCoupon'
>;

export type PostageData = Pick<
  TestData,
  | 'postage'
  | 'postagePricePerPiece'
  | 'orderType'
>;

export type TaxData = Pick<
  TestData,
  | 'tax'
  |'calculateTaxCondition'
>;
export type ShippingPriceData = Pick<
  TestData,
  | 'orderBaseShipping'
  | 'shippingPricePerPiece'

>;
export type FulfillmentData = Pick<
  TestData,
  | 'fullfilmentShippingOrHandlingFee'
  | 'fullfilmentShippingMarkupFee'
  | 'fullfilmentShippingOrHandlingFeeTypeAmountPercent'
  | 'fullfilmentShippingMarkupFeeAmountPercentTypeAmount'
  | 'userOrderShippingHandlingFee'
>;