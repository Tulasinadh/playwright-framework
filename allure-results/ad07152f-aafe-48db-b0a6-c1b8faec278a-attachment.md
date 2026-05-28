# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('//button[normalize-space()=\'+ Show Advanced\']')
    - locator resolved to <button type="button" class="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors duration-150">+ Show Advanced</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">…</div> intercepts pointer events
    - retrying click action
      - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  63 × retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">…</div> intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Test source

```ts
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
  107 | /*
  108 |       // Update product code
  109 |       const codeBox = this.xpath.ProductCodeTextBox;
  110 |         await codeBox.click();
  111 |         await codeBox.clear();
  112 |       await codeBox.fill(data.productType);
  113 | */
  114 |       // Pricing section
  115 | await this.xpath.collapseAll.click();
  116 | await this.xpath.prodPricing.click();
  117 | 
  118 |       const basePriceBox = this.xpath.basePriceTextBoxDynamic;
  119 |       await basePriceBox.click();
  120 |      for (let i = 0; i <= 5; i++) {
  121 |          await this.page.keyboard.press('Backspace');  // your code here
  122 |         }
  123 |     await basePriceBox.fill(String(data.productBasePrice));
  124 | 
  125 |       // Download price
  126 |     const downloadBox = this.xpath.downloadPrice;
  127 |          for (let i = 0; i <= 5; i++) {
  128 |          await this.page.keyboard.press('Backspace');  // your code here
  129 |         }
  130 |     await downloadBox.fill(String(data.downloadPrice));
  131 | 
  132 |       // Advanced section
> 133 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
      |                                                                                ^ Error: locator.click: Target page, context or browser has been closed
  134 | 
  135 | const taxToggle = this.xpath.taxExemptCheckBox;
  136 | 
  137 | // get current state
  138 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  139 | 
  140 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  141 |   if (!isOn) {
  142 |     await taxToggle.click();
  143 |   }
  144 |   console.log('Tax Exempt set to YES');
  145 | } else {
  146 |   if (isOn) {
  147 |     await taxToggle.click();
  148 |   }
  149 |   console.log('Tax Exempt set to NO');
  150 | }
  151 |       // Save product
  152 |     await this.xpath.productInfoSave.click();
  153 |       console.log('Product Info saved');
  154 | 
  155 |       // Turn product back ON
  156 |       await statusToggle.click();
  157 |      await this.xpath.productAlertOK.click();
  158 | 
  159 |       console.log('Product Alert OK clicked');
  160 | 
  161 |       // Navigate home
  162 |      await this.xpath.adminHomeLink.click();
  163 | 
  164 |       console.log('Product setup completed:', data.productType);
  165 | 
  166 |     } catch (error: any) {
  167 |       console.error('Product Setup Failed:', error.message);
  168 |       throw error;
  169 |     }
  170 |   }
  171 | }
```