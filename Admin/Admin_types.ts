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

export type ViewSummaryPriceInformation = Pick<
  TestData,
  | 'quantity'
  | 'productPricePP'
  | 'subTotal'
  | 'addons'
  | 'postage'
  | 'downloadPrice'
  | 'totalPrice'
  | 'discPer'
  | 'discountCalculationFromSubTotal'
  | 'orderType'
  | 'parameters'
  | 'productType'
  | 'orderBase'
  | 'enablePromotionsOrDiscounts'
  | 'weightType'
  | 'priceAfterApplyingFulfillmentShippingMarkupFee'
  | 'orderAmountValue'
  | 'decimalValue'
  | 'productBasePrice'
>;

export type ShoppingCartPriceInformation = Pick<
  TestData,
  | 'quantity'
  | 'subTotal'
  | 'productPricePP'
  | 'discount'
  | 'addons'
  | 'totalPrice'
  | 'discPer'
  | 'orderType'
  | 'parameters'
  | 'productType'
  | 'orderBase'
  | 'weightType'
  | 'enablePromotionsOrDiscounts'
  | 'discountCalculationFromSubTotal'
  | 'priceAfterApplyingFulfillmentShippingMarkupFee'
  | 'orderAmountValue'
  | 'decimalValue'
>;

export type OrderCheckOutPriceInformation = Pick<
  TestData,
  | 'quantity'
  | 'productPricePP'
  | 'discount'
  | 'addons'
  | 'totalPrice'
  | 'total'
  | 'promotionCoupon'
  | 'promotionDiscPer'
  | 'tax'
  | 'priceAfterCalculatingTax'
  | 'addonPricePerPiece'
  | 'discPer'
  | 'promotionDiscountAfterSubtractingFromSubtotal'
  | 'discountCalculationFromSubTotal'
  | 'orderType'
  | 'parameters'
  | 'productType'
  | 'orderBase'
  | 'orderBaseShipping'
  | 'calculateTaxCondition'
  | 'enablePromotionsOrDiscounts'
  | 'weightType'
  | 'subTotal'
  | 'orderAmountValue'
  | 'userOrderShippingHandlingFee'
  | 'priceAfterApplyingFulfillmentShippingMarkupFee'
  | 'isShippingTaxable'
  | 'priceAfterApplyingCoupon'
  | 'isTaxExempt'
  | 'decimalValue'
  | 'shippingPricePerPiece'
  | 'enablePromotionsOrDiscounts'
>;

export type OrderSummaryPriceVerification = Pick<
  TestData,
  | 'totalPrice'
  | 'total'
  | 'tax'
  | 'priceAfterCalculatingTax'
  | 'orderType'
  | 'subTotal'
  | 'userOrderShippingHandlingFee'
  | 'shippingPricePerPiece'
>;
export type Gen5ViewOrdersOrderInfo = Pick<
  TestData,
  | 'subTotal'
  | 'total'
  | 'addons'
  | 'shippingPricePerPiece'
  | 'tax'
  | 'priceAfterCalculatingTax'
  | 'userOrderShippingHandlingFee'
  | 'postage'
  | 'discPer'
  | 'discount'
  | 'discountCalculationFromSubTotal'
  | 'enablePromotionsOrDiscounts'
  | 'promotionDiscPer'
  | 'promotionCoupon'
  | 'promotionDiscountAfterSubtractingFromSubtotal'
  | 'orderType'
> & {
  pageName: string;
  priceType: string;
  store: string;
};

export type Gen5ViewOrdersProductsinfo = Pick<
  TestData,
  | 'subTotal'
  | 'addons'
  | 'postage'
  | 'discPer'
  | 'discount'
  | 'discountCalculationFromSubTotal'
  | 'enablePromotionsOrDiscounts'
  | 'quantity'
  | 'productPricePP'
  | 'orderType'
> & {
  pageName: string;
  store: string;
};

export type Gen5ViewOrdersShippinginfo = Pick<
  TestData,
  | 'orderBaseShipping'
  | 'shippingPricePerPiece'
>& {
  pageName: string;
  store: string;
};

