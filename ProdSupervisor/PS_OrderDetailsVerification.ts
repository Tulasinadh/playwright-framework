import { ViewOrderDetailsVerification } from '../User/ViewOrderDetailsVerification';
import { ApproverLoginandLogout } from '../Approver/App_LoginandLogout';
import { Xpath } from '../Utilities/Xpath';
import { Page } from '@playwright/test';
import {
  Gen5ViewOrdersOrderInfo,
  Gen5ViewOrdersProductsinfo,
  Gen5ViewOrdersShippinginfo
} from '../Admin/Admin_types';
import { ProdSupervisorLoginandLogout } from './PS_LoginandLogout';

export class PS_OrderDetailsVerification {

  private xpath: Xpath;

  constructor(private page: Page) {
    this.xpath = new Xpath(page);
  }

  async PSverifyOrderDetails(
    orderInfo: Gen5ViewOrdersOrderInfo,
    productInfo: Gen5ViewOrdersProductsinfo,
    shippingInfo: Gen5ViewOrdersShippinginfo,
    orderNumber: string
  ) {

    const VODV = new ViewOrderDetailsVerification(this.page, this.xpath);
    const PS = new ProdSupervisorLoginandLogout(this.page);

    // LOGIN
    await PS.PSLogin();
    console.log("********** PROD SUPERVISOR **********");

    // NAVIGATION
    console.log("Navigating to Orders > Overview in PS");

    await this.xpath.ApproverOrders.click();
    await this.page.waitForTimeout(2000);

    await this.xpath.ApproverOverview.click();
    await this.page.waitForTimeout(10000);

    await this.xpath.ApproverSearchOrder.waitFor({ state: 'visible' });

    await this.xpath.ApproverSearchOrder.click();
    await this.page.waitForTimeout(2000);

    await this.xpath.ApproverSearchOrder.fill(orderNumber);

    await this.xpath.APvieworderdeatil.click();

    console.log("Navigated to Prod Supervisor View Orders Page");

    const store = "App";

    // =====================================================
    // 1. ORDER INFO VERIFICATION
    // =====================================================
    await VODV.gen5ViewOrdersOrderInfoVerification({
      ...orderInfo,
      store,
      pageName: "ProdSupervisor",
      priceType: "App"
    });

    await this.page.waitForTimeout(3000);

    // =====================================================
    // 2. PRODUCTS VERIFICATION
    // =====================================================
    await this.page.locator("//span[normalize-space()='Products']").click();

    await VODV.gen5ViewOrdersProductsVerification({
      ...productInfo,
      store,
      pageName: "ProdSupervisor"
    });

    const orderType = orderInfo.orderType;

    // =====================================================
    // 3. SHIPPING VERIFICATION
    // =====================================================
    if (orderType !== "Mailinglist" && orderType !== "Download") {

      await this.page.waitForTimeout(2000);

      await this.page.locator("//span[normalize-space()='Shipping']").click();

      await VODV.gen5ViewOrdersOrderShippingVerification({
        ...shippingInfo,
        store,
        pageName: "ProdSupervisor"
      } as any);

      await this.page.waitForTimeout(2000);

    } else {
      console.log("NO Shipping Tab in View Order");
    }

    // CLOSE ORDER
    await this.page.locator("//button[normalize-space()='Cancel']").click();

    console.log("Completed the Price verification for the order in Approver");

    await this.page.waitForTimeout(2000);

    // LOGOUT
    await this.xpath.MyAccountMenu.click();
    await this.page.waitForTimeout(1000);

    await this.xpath.Alogout.click();

    console.log("Approver Logout is Done");
  }
}