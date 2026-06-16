# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Error: locator.click: Test ended.
Call log:
  - waiting for locator('//*[@id=\'root\']/div/div[2]/main/div/div/div[3]/div[2]/div[6]/div[2]/div/div[1]/div[3]/div/div[2]/input')

```

# Test source

```ts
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
  100 |   await this.page.locator('.fixed.inset-0').waitFor({
  101 |   state: 'hidden',
  102 |   timeout: 15000
  103 | });
  104 | 
  105 |   // Wait until product becomes offline/inactive
  106 |   await expect(statusToggle).toHaveAttribute('aria-checked', 'false', {
  107 |     timeout: 15000,
  108 |   });
  109 | 
  110 |   console.log('Product is now OFFLINE');
  111 | }
  112 | 
  113 |       // Pricing section
  114 | await this.xpath.collapseAll.click();
  115 | await this.xpath.prodPricing.click();
  116 | 
  117 | /*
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
  131 | */
  132 | const basePriceBox = this.xpath.basePriceTextBoxDynamic;
  133 | 
  134 | await basePriceBox.click();
  135 | 
  136 | await this.page.keyboard.press('Control+Shift+Home');
  137 | await this.page.keyboard.press('Backspace');
  138 |  console.log('Cleared Existing base price');
  139 | await basePriceBox.fill(String(data.productBasePrice));
  140 |  console.log('Product base price is updated');
  141 | // Small stabilization wait
  142 | await this.page.waitForTimeout(1000);
  143 | 
  144 | 
  145 | // Handle popup if it appears again
  146 | if (await this.xpath.productAlertOK.isVisible().catch(() => false)) {
  147 | 
  148 |   await this.xpath.productAlertOK.click();
  149 | 
  150 |   await this.page.locator('.fixed.inset-0').waitFor({
  151 |     state: 'hidden',
  152 |     timeout: 15000
  153 |   });
  154 | }
  155 | 
  156 | 
  157 | // Download price
  158 | const downloadBox = this.xpath.downloadPrice;
  159 | 
> 160 | await downloadBox.click();
      |                   ^ Error: locator.click: Test ended.
  161 | 
  162 | await this.page.keyboard.press('Control+Shift+Home');
  163 | await this.page.keyboard.press('Backspace');
  164 |  console.log('Cleared Existing download price');
  165 | await downloadBox.fill(String(data.downloadPrice));
  166 |  console.log('Product download price is updated');
  167 |       // Advanced section
  168 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  169 | 
  170 | const taxToggle = this.xpath.taxExemptCheckBox;
  171 | 
  172 | // get current state
  173 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  174 | 
  175 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  176 |   if (!isOn) {
  177 |     await taxToggle.click();
  178 |   }
  179 |   console.log('Tax Exempt set to YES');
  180 | } else {
  181 |   if (isOn) {
  182 |     await taxToggle.click();
  183 |   }
  184 |   console.log('Tax Exempt set to NO');
  185 | }
  186 |       // Save product
  187 |     await this.xpath.productInfoSave.click();
  188 |       console.log('Product Info saved');
  189 | 
  190 |       // Turn product back ON
  191 |       await statusToggle.click();
  192 |      await this.xpath.productAlertOK.click();
  193 | 
  194 |       console.log('Product Alert OK clicked');
  195 | 
  196 |       // Navigate home
  197 |      await this.xpath.adminHomeLink.click();
  198 | 
  199 |       console.log('Product setup completed:', data.productType);
  200 | 
  201 |     } catch (error: any) {
  202 |       console.error('Product Setup Failed:', error.message);
  203 |       throw error;
  204 |     }
  205 |   }
  206 | }
```