import { TestData } from '../Admin/Admin_types';

export function mapTestData(data: any): TestData {
  return {
    testId: data.testId,

    parameters: data.Parameters,
    productType: data.ProductType,
    orderType: data.OrderType,
    orderBase: data.OrderBase,

    paymentType: data.PaymentType,
    paymentSubOption: data.PaymentSubOption,

    costCenter: data.CostCenter as 'YES' | 'NO',

    shippingIsTaxable: data.shippingIsTaxable as 'YES' | 'NO',
    shipAddSameAsBillAdd: data.ShipAddSameAsBillAdd as 'YES' | 'NO',

    weightPerPackage: data.WeightPerPackage,

    calculateTaxCondition: data.calculateTaxCondition,

    enablePromotionsOrDiscounts: data.enablePromotionsOrDiscounts as 'ON' | 'OFF',
    enableZeroAmountOrder: data.enableZeroAmountOrder as 'YES' | 'NO',

    billingAddressForZeroAmount: data.BillingAddressForZeroAmount as 'YES' | 'NO',

    productBasePrice: data.ProductBasePrice,
    quantity: data.Quantity,

    productPricePP: data.ProudctPricePP,
    productPriceFR: data.ProudctPriceFR,
    downloadPrice: data.DownloadPrice,

    subTotal: data.SubTotal,
    discPer: data.DiscPer,
    discount: data.Discount,
    discountCalculationFromSubTotal: data.DiscountcalculationfromSubTotal,

    addons: data.Addons,
    postage: data.Postage,

    totalPrice: data.TotalPrice,

    promotionDiscPer: data.PromotionDiscPer,
    promotionCoupon: data.PromotionCoupon,

    discountPrice: data.DiscountPrice,

    tax: data.Tax,

    priceAfterApplyingCoupon: data.PriceafterpplyingCoupon,
    priceAfterCalculatingTax: data.Priceaftercalculatingtax,

    orderBaseShipping: data.OrderBaseShipping,
    total: data.Total,

    decimalValue: data.decimalValue,
    weightDecimalValue: data.Weightdecimalvalue,
    weightType: data.Weighttype,
    weightDecimalText: data.Weightdecimaltext,

    orderAmountValue: data.OrderAmountValue,

    isShippingTaxable: data.isShippingTaxable as 'YES' | 'NO',
    isPostageTaxable: data.IsPostageTaxable as 'YES' | 'NO',

    promotionDiscountAfterSubtractingFromSubtotal:
      data.Promotiondiscountaftersubtractingfromsubtotal,

    shippingPricePerPiece: data.ShippingPriceperpiece,
    addonPricePerPiece: data.AddonPriceperpiece,
    postagePricePerPiece: data.PostagePriceperpiece,

    payment1Price: data.Payment1Price,
    amtAfterPayment1: data.AmtAfterPayment1,

    payment2Price: data.Payment2Price,
    amtAfterPayment2: data.AmtAfterPayment2,

    payment3Price: data.Payment3Price,
    amtAfterPayment3: data.AmtAfterPayment3,

    payment4Price: data.Payment4Price,
    amtAfterPayment4: data.AmtAfterPayment4,

    payment5Price: data.Payment5Price,
    userOrderShippingHandlingFee: data.userordershippingorhandlingfee,
    priceAfterApplyingHandlingFee: data.Priceafterapplyinghandilingfee,

    fullfilmentShippingOrHandlingFeeTypeAmountPercent:
      data.FullfilmentShippingOrHandlingFeeTypeAmountPercent,

    fullfilmentShippingMarkupFeeAmountPercentTypeAmount:
      data.FullfilmentShippingMarkupFeeAmountPercentTypeAmount,

    fullfilmentShippingOrHandlingFee:
      data.FullfilmentShippingOrHandlingFee,

    fullfilmentShippingMarkupFee:
      data.FullfilmentShippingMarkupFee,

    priceAfterApplyingFulfillmentShippingMarkupFee:
      data.Priceafterapplyingfulfillmentshippingmarkupfee,

    ifShippingaddressIseditble:
      data.IfShippingaddressIseditble as 'YES' | 'NO',

    isTaxExempt: data.IsTaxExempt as 'YES' | 'NO',

    zeroAmountorder: data.ZeroAmountorder as 'YES' | 'NO',

    orderTypeSplitShip: data["Order TypeSplitShip"],

    customrole: data.Customrole as 'YES' | 'NO'
  };
}