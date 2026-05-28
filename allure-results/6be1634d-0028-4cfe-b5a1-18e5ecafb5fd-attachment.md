# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Error: locator.fill: Test ended.
Call log:
  - waiting for locator('//*[@id=\'root\']/div/div[2]/main/div/div/div[3]/div[2]/div[6]/div[2]/div/div[1]/div[3]/div/div[2]/input')

```

# Test source

```ts
  24  |   await fallback.click();
  25  |   //await this.xpath.product.click();
  26  |    console.log('clicked on products label');
  27  |   // Click again to ensure we are in the right section
  28  | 
  29  |   await expect(productsOverview).toBeVisible({ timeout: 10000 });
  30  |   await productsOverview.click();
  31  | }
  32  | console.log('Navigated to Products Overview');
  33  | 
  34  |       // Search product
  35  | await this.xpath.productsSearchBox.fill(data.productType);
  36  | await this.page.keyboard.press('Enter');
  37  | 
  38  | await expect(this.xpath.editLink.first()).toBeVisible({
  39  |   timeout: 60000
  40  | });
  41  | 
  42  | // Optional small stabilization wait
  43  | await this.page.waitForTimeout(2000);
  44  | 
  45  | await Promise.all([
  46  |   this.page.waitForURL(/\/admin\/products\/edit\/\d+/, {
  47  |     timeout: 120000
  48  |   }),
  49  |   this.xpath.editLink.first().click()
  50  | ]);
  51  | 
  52  | console.log("Navigated URL:", this.page.url());
  53  | 
  54  | await this.page.waitForLoadState('domcontentloaded');
  55  | 
  56  | // Wait for loader to disappear
  57  | const loader = this.page.locator('.loading, .spinner, .overlay');
  58  | 
  59  | if (await loader.count()) {
  60  |   await loader.waitFor({
  61  |     state: 'hidden',
  62  |     timeout: 120000
  63  |   });
  64  | }
  65  | 
  66  | // Wait for Save button
  67  | const saveButton = this.page.getByRole('button', { name: /save/i });
  68  | await expect(saveButton).toBeVisible({
  69  |   timeout: 120000
  70  | });
  71  | 
  72  | const statusToggle = this.xpath.productStatus;
  73  | await expect(this.xpath.productStatus).toBeVisible();
  74  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  75  |       console.log('Checkbox selected:', isActive);
  76  | /*
  77  |       if (isActive) {
  78  |         console.log('Product is ACTIVE. Turning OFF...');
  79  |         await statusToggle.click();
  80  | 
  81  |         await this.xpath.productAlertOK.click();
  82  |         await this.page.waitForTimeout(5000);
  83  |       }
  84  |    */
  85  |        if (isActive) {
  86  |   console.log('Product is ACTIVE. Turning OFF...');
  87  | 
  88  |   // Click toggle
  89  |   await statusToggle.click();
  90  | 
  91  |   // Wait for popup/button to appear
  92  |   await this.xpath.productAlertOK.waitFor({
  93  |     state: 'visible',
  94  |     timeout: 10000,
  95  |   });
  96  | 
  97  |   // Confirm action
  98  |   await this.xpath.productAlertOK.click();
  99  | 
  100 |   // Wait until product becomes offline/inactive
  101 |   await expect(statusToggle).toHaveAttribute('aria-checked', 'false', {
  102 |     timeout: 15000,
  103 |   });
  104 | 
  105 |   console.log('Product is now OFFLINE');
  106 | }
  107 | 
  108 |       // Pricing section
  109 | await this.xpath.collapseAll.click();
  110 | await this.xpath.prodPricing.click();
  111 | 
  112 |       const basePriceBox = this.xpath.basePriceTextBoxDynamic;
  113 |       await basePriceBox.click();
  114 |      for (let i = 0; i <= 5; i++) {
  115 |          await this.page.keyboard.press('Backspace');  // your code here
  116 |         }
  117 |     await basePriceBox.fill(String(data.productBasePrice));
  118 | 
  119 |       // Download price
  120 |     const downloadBox = this.xpath.downloadPrice;
  121 |          for (let i = 0; i <= 5; i++) {
  122 |          await this.page.keyboard.press('Backspace');  // your code here
  123 |         }
> 124 |     await downloadBox.fill(String(data.downloadPrice));
      |                       ^ Error: locator.fill: Test ended.
  125 | 
  126 |       // Advanced section
  127 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  128 | 
  129 | const taxToggle = this.xpath.taxExemptCheckBox;
  130 | 
  131 | // get current state
  132 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  133 | 
  134 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  135 |   if (!isOn) {
  136 |     await taxToggle.click();
  137 |   }
  138 |   console.log('Tax Exempt set to YES');
  139 | } else {
  140 |   if (isOn) {
  141 |     await taxToggle.click();
  142 |   }
  143 |   console.log('Tax Exempt set to NO');
  144 | }
  145 |       // Save product
  146 |     await this.xpath.productInfoSave.click();
  147 |       console.log('Product Info saved');
  148 | 
  149 |       // Turn product back ON
  150 |       await statusToggle.click();
  151 |      await this.xpath.productAlertOK.click();
  152 | 
  153 |       console.log('Product Alert OK clicked');
  154 | 
  155 |       // Navigate home
  156 |      await this.xpath.adminHomeLink.click();
  157 | 
  158 |       console.log('Product setup completed:', data.productType);
  159 | 
  160 |     } catch (error: any) {
  161 |       console.error('Product Setup Failed:', error.message);
  162 |       throw error;
  163 |     }
  164 |   }
  165 | }
```