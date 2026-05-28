# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'click')
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - img "Logo" [ref=e9] [cursor=pointer]
      - button [ref=e10] [cursor=pointer]
    - navigation [ref=e11]:
      - generic [ref=e12]:
        - link "Home" [ref=e14] [cursor=pointer]:
          - /url: /admin
          - img [ref=e15]
          - generic [ref=e18]: Home
        - link "Settings" [ref=e20] [cursor=pointer]:
          - /url: /admin/settings
          - img [ref=e21]
          - generic [ref=e24]: Settings
        - button "Orders" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]:
            - img [ref=e29]
            - generic [ref=e33]: Orders
          - img [ref=e34]
        - button "Users" [ref=e38] [cursor=pointer]:
          - generic [ref=e39]:
            - img [ref=e40]
            - generic [ref=e45]: Users
          - img [ref=e46]
        - button "Analytics" [ref=e50] [cursor=pointer]:
          - generic [ref=e51]:
            - img [ref=e52]
            - generic [ref=e53]: Analytics
          - img [ref=e54]
        - generic [ref=e57]:
          - button "Products" [ref=e58] [cursor=pointer]:
            - generic [ref=e59]:
              - img [ref=e60]
              - generic [ref=e64]: Products
            - img [ref=e65]
          - generic [ref=e67]:
            - link "Overview" [ref=e68] [cursor=pointer]:
              - /url: /admin/products
            - link "Variant Options" [ref=e69] [cursor=pointer]:
              - /url: /admin/variant
            - link "Promotions" [ref=e70] [cursor=pointer]:
              - /url: /admin/promotions
            - link "Add-ons" [ref=e71] [cursor=pointer]:
              - /url: /admin/addOns
            - link "Pricing" [ref=e72] [cursor=pointer]:
              - /url: /admin/pricing
            - link "Postage Pricing" [ref=e73] [cursor=pointer]:
              - /url: /admin/postagePricing
            - link "Categories" [ref=e74] [cursor=pointer]:
              - /url: /admin/categories
            - link "Asset Sources" [ref=e75] [cursor=pointer]:
              - /url: /admin/assetsources
            - link "Attributes" [ref=e76] [cursor=pointer]:
              - /url: /admin/attributes/product
            - link "Product Quick Update" [ref=e77] [cursor=pointer]:
              - /url: /admin/quickupdate
            - link "Global Value List" [ref=e78] [cursor=pointer]:
              - /url: /admin/globalValueList
        - link "Themes" [ref=e80] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2NzQyMjl9.UPqJ6_QaqdwqTl4NZsugssPCbwYSm3x8Rc9o_8hNLQU&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2ODE0Mjl9.Crl9DeLqTD6DSVjyKn8F4l9qc5Tpm0yH6fNsqRe2Vkgvkjezlh&action=editor
          - img [ref=e81]
          - generic [ref=e87]: Themes
    - button "Show less" [ref=e89] [cursor=pointer]:
      - img [ref=e90]
  - generic [ref=e93]:
    - banner [ref=e94]:
      - generic [ref=e96]:
        - generic [ref=e97]:
          - generic [ref=e99]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e100]
          - generic [ref=e102]: ACGen5_LT
        - generic [ref=e103]:
          - generic [ref=e104]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e105] [cursor=pointer]:
            - img [ref=e106]
          - button "Open user menu" [ref=e112] [cursor=pointer]:
            - generic [ref=e113]: Open user menu
            - img [ref=e114]
    - main [ref=e117]:
      - generic [ref=e119]:
        - list [ref=e121]:
          - listitem [ref=e122]:
            - link "Home" [ref=e123] [cursor=pointer]:
              - /url: /admin/home
            - generic [ref=e124]: /
          - listitem [ref=e125]:
            - link "Products" [ref=e126] [cursor=pointer]:
              - /url: /admin/products
            - generic [ref=e127]: /
          - listitem [ref=e128]:
            - generic [ref=e129]: Edit Product
        - generic [ref=e130]:
          - button "Back" [ref=e131] [cursor=pointer]:
            - img [ref=e132]
          - heading "Edit Product" [level=1] [ref=e134]
        - generic [ref=e135]:
          - generic [ref=e139]:
            - generic [ref=e140]:
              - generic [ref=e144]:
                - searchbox "Search Field..." [ref=e145]
                - img [ref=e146]
              - button "Filter Sections 8" [ref=e150] [cursor=pointer]:
                - img [ref=e151]
                - generic [ref=e153]: Filter Sections
                - generic [ref=e154]: "8"
              - button "Collapse All" [ref=e155] [cursor=pointer]
            - generic [ref=e156]:
              - button "Duplicate" [ref=e157] [cursor=pointer]:
                - generic [ref=e158]: Duplicate
              - button "Push" [ref=e159] [cursor=pointer]:
                - generic [ref=e160]: Push
              - button "Delete" [ref=e161] [cursor=pointer]:
                - generic [ref=e162]: Delete
              - button "Save" [ref=e163] [cursor=pointer]:
                - generic [ref=e164]: Save
          - generic [ref=e165]:
            - generic [ref=e166]:
              - generic [ref=e167]:
                - generic:
                  - generic:
                    - heading [level=3]
              - generic [ref=e170]:
                - generic [ref=e172]:
                  - checkbox [checked] [ref=e176] [cursor=pointer]
                  - generic [ref=e177]:
                    - generic [ref=e179]: Status
                    - paragraph [ref=e180]: Toggle to set product status as Active or Inactive
                - generic [ref=e181]:
                  - button "Dials" [ref=e182] [cursor=pointer]:
                    - img [ref=e183]
                    - generic [ref=e184]: Dials
                  - button "Personalization" [ref=e185] [cursor=pointer]:
                    - img [ref=e186]
                    - generic [ref=e191]: Personalization
                - tooltip "Modify personalization settings": Modify personalization settings
            - generic [ref=e192]:
              - generic [ref=e194] [cursor=pointer]:
                - img [ref=e195]
                - heading "Product Information" [level=3] [ref=e198]
              - generic [ref=e201]:
                - generic [ref=e203]:
                  - generic [ref=e204]:
                    - generic [ref=e205]: Name
                    - generic [ref=e206]: "*"
                  - paragraph [ref=e207]: Enter a unique product name
                  - textbox "Name" [ref=e210]: Dynamic xmpie_AT
                - generic [ref=e212]:
                  - generic [ref=e214]: Code
                  - paragraph [ref=e215]: Enter a unique product code
                  - textbox "Code" [ref=e218]: Dynamic xmpie_AT
                - generic [ref=e220]:
                  - generic [ref=e222]: Short Description
                  - paragraph [ref=e223]: Enter a product short description
                  - textbox "Short Description" [ref=e225]
                - generic [ref=e227]:
                  - generic [ref=e228]:
                    - generic [ref=e229]: Description
                    - generic [ref=e230]: "*"
                  - paragraph [ref=e231]: Enter a detailed description about product
                  - generic [ref=e236]:
                    - generic [ref=e240]:
                      - listitem "Change mode" [ref=e241]:
                        - button [ref=e242] [cursor=pointer]:
                          - img [ref=e244]
                      - listitem "Bold" [ref=e247]:
                        - button [ref=e248] [cursor=pointer]:
                          - img [ref=e250]
                      - listitem "Italic" [ref=e252]:
                        - button [ref=e253] [cursor=pointer]:
                          - img [ref=e255]
                      - listitem "Underline" [ref=e257]:
                        - button [ref=e258] [cursor=pointer]:
                          - img [ref=e260]
                      - listitem "Strike through" [ref=e262]:
                        - button [ref=e263] [cursor=pointer]:
                          - img [ref=e265]
                      - listitem "Insert Unordered List" [ref=e268]:
                        - button [ref=e269] [cursor=pointer]:
                          - img [ref=e271]
                        - img [ref=e274] [cursor=pointer]
                      - listitem "Insert Ordered List" [ref=e276]:
                        - button [ref=e277] [cursor=pointer]:
                          - img [ref=e279]
                        - img [ref=e282] [cursor=pointer]
                      - listitem "Decrease Indent" [ref=e285]:
                        - button [disabled]:
                          - generic:
                            - img
                      - listitem "Increase Indent" [ref=e286]:
                        - button [ref=e287] [cursor=pointer]:
                          - img [ref=e289]
                      - listitem "Font family" [ref=e292]:
                        - button [ref=e293] [cursor=pointer]:
                          - img [ref=e295]
                        - img [ref=e298] [cursor=pointer]
                      - listitem "Font size" [ref=e300]:
                        - button [ref=e301] [cursor=pointer]:
                          - img [ref=e303]
                        - img [ref=e306] [cursor=pointer]
                      - listitem "Fill color or set the text color" [ref=e308]:
                        - button [ref=e309] [cursor=pointer]:
                          - img [ref=e311]
                        - img [ref=e314] [cursor=pointer]
                      - listitem "Insert format block" [ref=e316]:
                        - button [ref=e317] [cursor=pointer]:
                          - img [ref=e319]
                        - img [ref=e322] [cursor=pointer]
                      - listitem "Insert Image" [ref=e325]:
                        - button [ref=e326] [cursor=pointer]:
                          - img [ref=e328]
                      - listitem "Insert table" [ref=e330]:
                        - button [ref=e331] [cursor=pointer]:
                          - img [ref=e333]
                      - listitem "Insert link" [ref=e335]:
                        - button [ref=e336] [cursor=pointer]:
                          - img [ref=e338]
                      - listitem "Insert file" [ref=e340]:
                        - button [ref=e341] [cursor=pointer]:
                          - img [ref=e343]
                      - listitem "superscript" [ref=e345]:
                        - button [ref=e346] [cursor=pointer]:
                          - img [ref=e348]
                      - listitem "subscript" [ref=e350]:
                        - button [ref=e351] [cursor=pointer]:
                          - img [ref=e353]
                      - listitem "Align" [ref=e356]:
                        - button [ref=e357] [cursor=pointer]:
                          - img [ref=e359]
                        - img [ref=e362] [cursor=pointer]
                      - listitem "Undo" [ref=e364]:
                        - button [disabled]:
                          - generic:
                            - img
                      - listitem "Redo" [ref=e365]:
                        - button [disabled]:
                          - generic:
                            - img
                      - listitem "Clear Formatting" [ref=e366]:
                        - button [ref=e367] [cursor=pointer]:
                          - img [ref=e369]
                    - paragraph [ref=e373]: Dynamic Order process for XMPIE
                - generic [ref=e375]:
                  - generic [ref=e376]:
                    - generic [ref=e377]: Category
                    - generic [ref=e378]: "*"
                  - paragraph [ref=e379]: Select one or more categories or subcategories to classify the product
                  - generic [ref=e383]:
                    - log [ref=e385]
                    - generic [ref=e386]:
                      - generic [ref=e387]:
                        - generic [ref=e388]:
                          - generic "Xmpie_Ship" [ref=e390]
                          - button "Remove Xmpie_Ship" [ref=e391] [cursor=pointer]:
                            - img [ref=e392]
                        - combobox [ref=e395]
                      - generic [ref=e396]:
                        - img [ref=e398]
                        - img [ref=e402]
                - generic [ref=e405]:
                  - generic [ref=e407]: Keyword(s)
                  - paragraph [ref=e408]: User enters a keyword in the search bar to find relevant products
                  - textbox "Comma-separated keywords" [ref=e410]
                - generic [ref=e412]:
                  - generic [ref=e414]: Product Type
                  - paragraph [ref=e415]: The type of product
                  - generic [ref=e417]: Dynamic
                - generic [ref=e419]:
                  - generic [ref=e421]: Process Type
                  - paragraph [ref=e422]: Select process type from the dropdown
                  - generic [ref=e424]: Print
                - generic [ref=e425]:
                  - generic [ref=e427]:
                    - generic [ref=e428]:
                      - generic [ref=e429]: Effective Date
                      - generic [ref=e430]: "*"
                    - paragraph [ref=e431]: Select the effective date for the product
                    - generic [ref=e435]:
                      - textbox "Select Effective date" [ref=e438]: 06/17/2025
                      - img
                  - generic [ref=e440]:
                    - generic [ref=e441]:
                      - generic [ref=e442]: Expiry Date
                      - generic [ref=e443]: "*"
                    - paragraph [ref=e444]: Select the expiry date for the product
                    - generic [ref=e448]:
                      - textbox "Select Expiry date" [ref=e451]: 05/13/2099
                      - img
            - generic [ref=e452]:
              - generic [ref=e454] [cursor=pointer]:
                - img [ref=e455]
                - heading "Media" [level=3] [ref=e458]
              - generic [ref=e461]:
                - generic [ref=e464]:
                  - generic [ref=e465]:
                    - generic [ref=e466]: Thumbnail Image
                    - generic [ref=e467]: "*"
                  - paragraph [ref=e468]: Upload a thumbnail image for the product
                  - generic [ref=e470]:
                    - generic [ref=e471]:
                      - img "NAAzADMANwA3ADYA_Thumb.jpg" [ref=e475]
                      - button "Remove" [ref=e477] [cursor=pointer]
                    - paragraph [ref=e479]: "Note: Upload a thumbnail image .png, .jpg, .jpeg, .gif, .bmp, .tif"
                - generic [ref=e482]:
                  - generic [ref=e484]: Preview Image
                  - paragraph [ref=e485]: Upload a preview image for the product
                  - generic [ref=e487]:
                    - generic [ref=e490]:
                      - img [ref=e492]
                      - generic [ref=e495]:
                        - generic [ref=e496] [cursor=pointer]:
                          - text: Upload
                          - button "Upload" [ref=e497]
                        - paragraph [ref=e498]: or drag and drop
                    - paragraph [ref=e500]: "Note: Upload a preview image .png, .jpg, .jpeg, .gif, .bmp, .tif, .pdf"
            - generic [ref=e501]:
              - generic [ref=e503] [cursor=pointer]:
                - img [ref=e504]
                - heading "Production Settings" [level=3] [ref=e507]
              - generic [ref=e509]:
                - generic [ref=e510]:
                  - generic [ref=e512]:
                    - generic [ref=e514]: Provider
                    - paragraph [ref=e515]: Select the provider type
                    - textbox [disabled] [ref=e518]: XMPie
                  - generic [ref=e520]:
                    - generic [ref=e522]: VDP Account
                    - paragraph [ref=e523]: Click Refresh to get the latest VDP Accounts
                    - textbox [disabled] [ref=e526]: QA-Accu4.x
                  - generic [ref=e528]:
                    - generic [ref=e530]: VDP Campaign
                    - paragraph [ref=e531]: Click Refresh to get the latest VDP Campaigns
                    - textbox [disabled] [ref=e534]: New House
                  - generic [ref=e536]:
                    - generic [ref=e538]: VDP Document
                    - paragraph [ref=e539]: Click Refresh to get the latest VDP Documents
                    - generic [ref=e542]:
                      - textbox [disabled] [ref=e543]: NewHouse002.indd
                      - button "Change Document" [ref=e544] [cursor=pointer]
                  - generic [ref=e546]:
                    - generic [ref=e547]:
                      - generic [ref=e548]: Production Settings
                      - generic [ref=e549]: "*"
                    - paragraph [ref=e550]: Select the production settings for the product
                    - generic [ref=e554]:
                      - log [ref=e556]
                      - generic [ref=e557]:
                        - generic [ref=e558]:
                          - generic [ref=e559]: P1
                          - combobox [ref=e561]
                        - generic [ref=e562]:
                          - img [ref=e564]
                          - img [ref=e568]
                  - generic [ref=e571]:
                    - generic [ref=e573]: Proof Format Type
                    - paragraph [ref=e574]: Choose the proof format type for the product
                    - generic [ref=e576]:
                      - radio "Pdf" [checked] [ref=e577]
                      - text: Pdf
                      - radio "Jpg" [ref=e578]
                      - text: Jpg
                  - generic [ref=e580]:
                    - checkbox [ref=e583] [cursor=pointer]
                    - generic [ref=e584]:
                      - generic [ref=e586]: Use Variants
                      - paragraph [ref=e587]: Allows configuring product variants and options (e.g., size, color)
                  - generic [ref=e589]:
                    - generic [ref=e590]:
                      - generic [ref=e591]: Fulfillment Location
                      - generic [ref=e592]: "*"
                    - paragraph [ref=e593]: Select the fulfillment location for the product
                    - generic [ref=e597]:
                      - log [ref=e599]
                      - generic [ref=e600]:
                        - generic [ref=e601]:
                          - generic [ref=e602]: FTP_print
                          - combobox [ref=e604]
                        - generic [ref=e605]:
                          - img [ref=e607]
                          - img [ref=e611]
                - button "+ Show Advanced" [ref=e613] [cursor=pointer]
            - generic [ref=e614]:
              - generic [ref=e616] [cursor=pointer]:
                - img [ref=e617]
                - heading "Additional Settings" [level=3] [ref=e620]
              - generic [ref=e622]:
                - generic [ref=e624]:
                  - generic [ref=e625]:
                    - generic [ref=e626]: Minimum Quantity
                    - generic [ref=e627]: "*"
                  - paragraph [ref=e628]: Enter the minimum quantity for the product
                  - spinbutton [ref=e630]: "1"
                - generic [ref=e632]:
                  - generic [ref=e634]: Maximum Quantity
                  - paragraph [ref=e635]: Enter the maximum quantity for the product
                  - spinbutton [ref=e637]
                - generic [ref=e639]:
                  - generic [ref=e640]:
                    - generic [ref=e641]: Lead Time In Days
                    - generic [ref=e642]: "*"
                  - paragraph [ref=e643]: Enter the lead time in days of the product to determine the delivery date
                  - generic [ref=e645]:
                    - spinbutton [ref=e646]: "0"
                    - text: in days
                - generic [ref=e648]:
                  - generic [ref=e650]: Usage Mode Type
                  - paragraph [ref=e651]: Select the usage mode type of the product
                  - generic [ref=e654]:
                    - log [ref=e656]
                    - generic [ref=e657]:
                      - generic [ref=e658]:
                        - generic [ref=e659]: Regular
                        - combobox [ref=e661]
                      - img [ref=e665]
                - generic [ref=e668]:
                  - generic [ref=e670]: Selling Unit Of Measurement
                  - paragraph [ref=e671]: Select the selling unit of measurement of the product
                  - generic [ref=e675]:
                    - log [ref=e677]
                    - generic [ref=e678]:
                      - generic [ref=e679]:
                        - generic [ref=e680]: Select UOM type
                        - combobox [ref=e682]
                      - generic [ref=e683]:
                        - img [ref=e685]
                        - img [ref=e689]
                - generic [ref=e692]:
                  - checkbox [ref=e695] [cursor=pointer]
                  - generic [ref=e696]:
                    - generic [ref=e698]: Use Shipping Address in Personalization
                    - paragraph [ref=e699]: Enable to use the shipping address in personalization of the product
                - button "+ Show Advanced" [ref=e700] [cursor=pointer]
            - generic [ref=e701]:
              - generic [ref=e703] [cursor=pointer]:
                - img [ref=e704]
                - heading "Pricing" [level=3] [ref=e707]
              - generic [ref=e709]:
                - generic [ref=e710]:
                  - generic [ref=e712]:
                    - generic [ref=e714]: Minimum Price
                    - paragraph [ref=e715]: Enter product minimum price used when item price is lower
                    - spinbutton [ref=e717]
                  - generic [ref=e719]:
                    - generic [ref=e721]: Price Markup Percent
                    - paragraph [ref=e722]: Enter the price markup percent; the system shows the item price with the added markup during the order process
                    - generic [ref=e724]:
                      - spinbutton [ref=e725]
                      - text: "%"
                  - generic [ref=e727]:
                    - generic [ref=e729]: Download Price
                    - paragraph [ref=e730]: Set the download price
                    - spinbutton [ref=e732]: "10.23"
                  - generic [ref=e734]:
                    - generic [ref=e735]:
                      - generic [ref=e736]: Pricing Options
                      - generic [ref=e737]: "*"
                    - paragraph [ref=e738]: Choose between predefined price codes or flexible product level pricing
                    - generic [ref=e739]:
                      - generic [ref=e741]:
                        - radio "Price Code" [checked] [ref=e742]
                        - text: Price Code
                        - radio "Product Level Pricing" [ref=e743]
                        - text: Product Level Pricing
                      - generic [ref=e745]:
                        - log [ref=e747]
                        - generic [ref=e748]:
                          - generic [ref=e749]:
                            - generic [ref=e750]: Price_AT
                            - combobox [ref=e752]
                          - generic [ref=e753]:
                            - img [ref=e755]
                            - img [ref=e759]
                      - generic [ref=e762]:
                        - table [ref=e764]:
                          - rowgroup [ref=e765]:
                            - row "Min Qty Max Qty Unit Price Unit Type Shipping Weight Shipping Unit Type" [ref=e766]:
                              - columnheader "Min Qty" [ref=e767] [cursor=pointer]
                              - columnheader "Max Qty" [ref=e768] [cursor=pointer]
                              - columnheader "Unit Price" [ref=e769] [cursor=pointer]
                              - columnheader "Unit Type" [ref=e770] [cursor=pointer]
                              - columnheader "Shipping Weight" [ref=e771] [cursor=pointer]
                              - columnheader "Shipping Unit Type" [ref=e772] [cursor=pointer]
                          - rowgroup [ref=e773]:
                            - row "1 10 0.00 Flat Rate 0.0000" [ref=e774]:
                              - cell "1" [ref=e775]
                              - cell "10" [ref=e776]
                              - cell "0.00" [ref=e777]
                              - cell "Flat Rate" [ref=e778]
                              - cell "0.0000" [ref=e779]
                              - cell [ref=e780]
                            - row "11 20 12.74 Per Piece 0.0000" [ref=e781]:
                              - cell "11" [ref=e782]
                              - cell "20" [ref=e783]
                              - cell "12.74" [ref=e784]
                              - cell "Per Piece" [ref=e785]
                              - cell "0.0000" [ref=e786]
                              - cell [ref=e787]
                            - row "21 30 12.74 Per Piece 0.0000" [ref=e788]:
                              - cell "21" [ref=e789]
                              - cell "30" [ref=e790]
                              - cell "12.74" [ref=e791]
                              - cell "Per Piece" [ref=e792]
                              - cell "0.0000" [ref=e793]
                              - cell [ref=e794]
                            - row "31 40 1.23 Per Piece 0.0000" [ref=e795]:
                              - cell "31" [ref=e796]
                              - cell "40" [ref=e797]
                              - cell "1.23" [ref=e798]
                              - cell "Per Piece" [ref=e799]
                              - cell "0.0000" [ref=e800]
                              - cell [ref=e801]
                            - row "41 50 12.74 Per Piece 0.0000" [ref=e802]:
                              - cell "41" [ref=e803]
                              - cell "50" [ref=e804]
                              - cell "12.74" [ref=e805]
                              - cell "Per Piece" [ref=e806]
                              - cell "0.0000" [ref=e807]
                              - cell [ref=e808]
                        - generic [ref=e810]:
                          - generic [ref=e811]:
                            - generic [ref=e812]:
                              - generic [ref=e813]: "Rows per page:"
                              - combobox [ref=e814]:
                                - option "5" [selected]
                                - option "10"
                                - option "20"
                                - option "50"
                                - option "100"
                            - generic [ref=e815]: 1-5 of 6
                          - generic [ref=e816]:
                            - button "First Page" [disabled] [ref=e817]:
                              - img [ref=e818]
                            - button "Previous Page" [disabled] [ref=e821]:
                              - img [ref=e822]
                            - generic [ref=e824]:
                              - button "1" [ref=e825] [cursor=pointer]
                              - button "2" [ref=e826] [cursor=pointer]
                            - button "Next Page" [ref=e827] [cursor=pointer]:
                              - img [ref=e828]
                            - button "Last Page" [ref=e830] [cursor=pointer]:
                              - img [ref=e831]
                - button "+ Show Advanced" [ref=e834] [cursor=pointer]
            - generic [ref=e835]:
              - generic [ref=e837] [cursor=pointer]:
                - img [ref=e838]
                - heading "Add-ons" [level=3] [ref=e841]
              - table [ref=e846]:
                - rowgroup [ref=e847]:
                  - row "Name Required Default" [ref=e848]:
                    - columnheader "Name" [ref=e849] [cursor=pointer]
                    - columnheader "Required" [ref=e850] [cursor=pointer]
                    - columnheader "Default" [ref=e851] [cursor=pointer]
                - rowgroup [ref=e852]:
                  - row "AddOn AddOn Addon Options of product Select" [ref=e853]:
                    - cell "AddOn AddOn Addon Options of product" [ref=e854]:
                      - generic [ref=e856]:
                        - checkbox [checked] [ref=e859] [cursor=pointer]
                        - generic [ref=e860]:
                          - generic [ref=e862]: AddOn
                          - paragraph [ref=e863]: AddOn Addon Options of product
                    - cell [ref=e864]:
                      - checkbox [ref=e865]
                    - cell "Select" [ref=e866]:
                      - generic [ref=e868]:
                        - log [ref=e870]
                        - generic [ref=e871]:
                          - generic [ref=e872]:
                            - generic [ref=e873]: Select
                            - combobox [ref=e875]
                          - img [ref=e879]
                  - row "AddOn1 AddOn1 Addon Options of product" [ref=e881]:
                    - cell "AddOn1 AddOn1 Addon Options of product" [ref=e882]:
                      - generic [ref=e884]:
                        - checkbox [ref=e887] [cursor=pointer]
                        - generic [ref=e888]:
                          - generic [ref=e890]: AddOn1
                          - paragraph [ref=e891]: AddOn1 Addon Options of product
                    - cell [ref=e892]:
                      - checkbox [disabled] [ref=e893]
                    - cell [ref=e894]
            - generic [ref=e895]:
              - generic [ref=e897] [cursor=pointer]:
                - img [ref=e898]
                - heading "Custom Attributes" [level=3] [ref=e901]
              - generic [ref=e903]:
                - generic [ref=e905]:
                  - generic [ref=e907]: Additional Information Items
                  - paragraph [ref=e908]: Additional Information Items
                  - textbox [ref=e910]
                - generic [ref=e912]:
                  - generic [ref=e914]: No Of Impressions
                  - paragraph [ref=e915]: No Of Impressions
                  - textbox [ref=e917]
            - generic [ref=e918]:
              - generic [ref=e920] [cursor=pointer]:
                - img [ref=e921]
                - heading "Delivery Options" [level=3] [ref=e924]
              - generic [ref=e928]:
                - generic [ref=e929]:
                  - generic [ref=e930]:
                    - generic [ref=e931]:
                      - button [ref=e932]:
                        - img [ref=e933]
                      - generic [ref=e941]:
                        - checkbox [checked] [ref=e944] [cursor=pointer]
                        - generic [ref=e945]:
                          - generic [ref=e947]: Select From Existing List
                          - paragraph [ref=e948]: Enable the Select list functionality in the user flow and allow entering a custom display name in the following text field
                    - textbox [ref=e950]
                  - generic [ref=e951]:
                    - generic [ref=e952]:
                      - button [ref=e953]:
                        - img [ref=e954]
                      - generic [ref=e962]:
                        - checkbox [checked] [ref=e965] [cursor=pointer]
                        - generic [ref=e966]:
                          - generic [ref=e968]: Drop Shipment with List
                          - paragraph [ref=e969]: Enable the drop shipment with list functionality in the user flow and allow entering a custom display name in the following text field
                    - textbox [ref=e971]
                  - generic [ref=e972]:
                    - generic [ref=e973]:
                      - button [ref=e974]:
                        - img [ref=e975]
                      - generic [ref=e983]:
                        - checkbox [checked] [ref=e986] [cursor=pointer]
                        - generic [ref=e987]:
                          - generic [ref=e989]: Upload a New List
                          - paragraph [ref=e990]: Enable list upload functionality in the user flow and allow entering a custom display name in the following text field
                    - textbox [ref=e992]
                  - generic [ref=e994]:
                    - button [ref=e995]:
                      - img [ref=e996]
                    - generic [ref=e1004]:
                      - checkbox [ref=e1007] [cursor=pointer]
                      - generic [ref=e1010]: Buy a List
                  - generic [ref=e1012]:
                    - button [ref=e1013]:
                      - img [ref=e1014]
                    - generic [ref=e1022]:
                      - checkbox [ref=e1025] [cursor=pointer]
                      - generic [ref=e1028]: Recipient DataSource
                  - generic [ref=e1030]:
                    - button [ref=e1031]:
                      - img [ref=e1032]
                    - generic [ref=e1040]:
                      - checkbox [ref=e1043] [cursor=pointer]
                      - generic [ref=e1046]: CRM List
                  - generic [ref=e1048]:
                    - button [ref=e1049]:
                      - img [ref=e1050]
                    - generic [ref=e1058]:
                      - checkbox [ref=e1061] [cursor=pointer]
                      - generic [ref=e1064]: EDDM List
                  - generic [ref=e1066]:
                    - button [ref=e1067]:
                      - img [ref=e1068]
                    - generic [ref=e1076]:
                      - checkbox [ref=e1079] [cursor=pointer]
                      - generic [ref=e1082]: Request a List
                - generic [ref=e1083]:
                  - generic [ref=e1085] [cursor=pointer]:
                    - img [ref=e1086]
                    - heading "Shipping Options" [level=3] [ref=e1089]
                  - generic [ref=e1092]:
                    - generic [ref=e1094]:
                      - generic [ref=e1096]:
                        - checkbox [checked] [ref=e1099] [cursor=pointer]
                        - generic [ref=e1100]:
                          - generic [ref=e1102]: Enable Shipping Options
                          - paragraph [ref=e1103]: Enable to display the shipping options
                      - button "Default Recipient Information" [ref=e1104] [cursor=pointer]
                    - generic [ref=e1106]:
                      - generic [ref=e1108]:
                        - checkbox [checked] [ref=e1111] [cursor=pointer]
                        - generic [ref=e1112]:
                          - generic [ref=e1114]: Ship to my Address
                          - paragraph [ref=e1115]: Enable to display 'Ship to My Address' during the order process and allow entering a custom display name in the following text field
                      - textbox [ref=e1120]
                      - generic [ref=e1123]:
                        - generic [ref=e1125]: Display Order
                        - paragraph [ref=e1126]: Enter display order for the shipping options
                        - spinbutton [ref=e1128]: "0"
                    - generic [ref=e1131]:
                      - generic [ref=e1133]: User Option
                      - paragraph [ref=e1134]: Choose user option
                      - generic [ref=e1136]:
                        - generic [ref=e1137]:
                          - radio "Print only" [ref=e1138]
                          - generic [ref=e1139]: Print only
                        - generic [ref=e1140]:
                          - radio "Download only" [ref=e1141]
                          - generic [ref=e1142]: Download only
                        - generic [ref=e1143]:
                          - radio "Print & Download" [checked] [ref=e1144]
                          - generic [ref=e1145]: Print & Download
                    - generic [ref=e1146]:
                      - generic [ref=e1148]:
                        - generic [ref=e1150]: Apply Print Quantity
                        - paragraph [ref=e1151]: Choose the number of copies to be printed at the fulfillment location
                        - generic [ref=e1153]:
                          - generic [ref=e1154]:
                            - radio "Single" [ref=e1155]
                            - generic [ref=e1156]: Single
                          - generic [ref=e1157]:
                            - radio "Entered Quantity" [checked] [ref=e1158]
                            - generic [ref=e1159]: Entered Quantity
                      - generic [ref=e1162]:
                        - generic [ref=e1164]: Weight Per Package (LBS)
                        - paragraph [ref=e1165]: Select the weight per package for the product
                        - generic [ref=e1168]:
                          - log [ref=e1170]
                          - generic [ref=e1171]:
                            - generic [ref=e1172]:
                              - generic [ref=e1173]: "25"
                              - combobox [ref=e1175]
                            - generic [ref=e1176]:
                              - img [ref=e1178]
                              - img [ref=e1182]
                - generic [ref=e1184]:
                  - generic [ref=e1185]:
                    - generic [ref=e1187] [cursor=pointer]:
                      - img [ref=e1188]
                      - heading "List Options" [level=3] [ref=e1191]
                    - generic [ref=e1194]:
                      - generic [ref=e1198]:
                        - checkbox [ref=e1202] [cursor=pointer]
                        - generic [ref=e1203]:
                          - generic [ref=e1205]: List Certification Required
                          - paragraph [ref=e1206]: Ensures that the list requires certification before processing.
                      - generic [ref=e1210]:
                        - checkbox [ref=e1214] [cursor=pointer]
                        - generic [ref=e1215]:
                          - generic [ref=e1217]: Include User Seed Data
                          - paragraph [ref=e1218]: Includes predefined test records (seed data) for tracking and validation.
                      - generic [ref=e1222]:
                        - checkbox [ref=e1226] [cursor=pointer]
                        - generic [ref=e1227]:
                          - generic [ref=e1229]: Include Master Seed List
                          - paragraph [ref=e1230]: Adds a master list of seed records for enhanced tracking
                      - generic [ref=e1234]:
                        - checkbox [ref=e1238] [cursor=pointer]
                        - generic [ref=e1239]:
                          - generic [ref=e1241]: Enable Sample Piece Option
                          - paragraph [ref=e1242]: Allows enabling sample pieces for preview before finalizing.
                      - generic [ref=e1246]:
                        - checkbox [ref=e1250] [cursor=pointer]
                        - generic [ref=e1251]:
                          - generic [ref=e1253]: Enable QR Code Tracking
                          - paragraph [ref=e1254]: Enables tracking of items using QR codes for better monitoring
                      - generic [ref=e1257]:
                        - generic [ref=e1259]: Output Filename
                        - paragraph [ref=e1260]: When a separate print file is generated for each record, this option assigns the output file name to the specified field.
                        - generic [ref=e1264] [cursor=pointer]:
                          - log [ref=e1266]
                          - generic [ref=e1267]:
                            - generic [ref=e1268]:
                              - generic [ref=e1269]: Select
                              - combobox "Select" [ref=e1271]
                            - img [ref=e1275]
                      - generic [ref=e1279]:
                        - generic [ref=e1281]: Sequential Number
                        - paragraph [ref=e1282]: When we need a coupon code for each record in the list, we generate a Sequential Number and associate it with the specified field.
                        - generic [ref=e1286] [cursor=pointer]:
                          - log [ref=e1288]
                          - generic [ref=e1289]:
                            - generic [ref=e1290]:
                              - generic [ref=e1291]: Select
                              - combobox "Select" [ref=e1293]
                            - img [ref=e1297]
                      - generic [ref=e1301]:
                        - generic [ref=e1303]: Delivery Option
                        - paragraph [ref=e1304]: Select how you want to receive the file, such as print, email, download, or other available methods.
                        - generic [ref=e1308] [cursor=pointer]:
                          - log [ref=e1310]
                          - generic [ref=e1311]:
                            - generic [ref=e1312]:
                              - generic [ref=e1313]: Select
                              - combobox "Select" [ref=e1315]
                            - img [ref=e1319]
                  - generic [ref=e1321]:
                    - generic [ref=e1323] [cursor=pointer]:
                      - img [ref=e1324]
                      - heading "Order/Batch Options" [level=3] [ref=e1327]
                    - generic [ref=e1331]:
                      - generic [ref=e1334]:
                        - generic [ref=e1336]: Order Number
                        - paragraph [ref=e1337]: Select the dial name to populate the order number in output files
                        - generic [ref=e1340]:
                          - log [ref=e1342]
                          - generic [ref=e1343]:
                            - generic [ref=e1344]:
                              - generic [ref=e1345]: Select
                              - combobox [ref=e1347]
                            - img [ref=e1351]
                      - generic [ref=e1355]:
                        - generic [ref=e1357]: Item Id
                        - paragraph [ref=e1358]: Select the dial name to populate the ItemId in output files
                        - generic [ref=e1361]:
                          - log [ref=e1363]
                          - generic [ref=e1364]:
                            - generic [ref=e1365]:
                              - generic [ref=e1366]: Select
                              - combobox [ref=e1368]
                            - img [ref=e1372]
                      - generic [ref=e1376]:
                        - generic [ref=e1378]: Item Quantity
                        - paragraph [ref=e1379]: Select the dial name to populate the item quantity in output files
                        - generic [ref=e1382]:
                          - log [ref=e1384]
                          - generic [ref=e1385]:
                            - generic [ref=e1386]:
                              - generic [ref=e1387]: Select
                              - combobox [ref=e1389]
                            - img [ref=e1393]
                  - generic [ref=e1395]:
                    - generic [ref=e1397] [cursor=pointer]:
                      - img [ref=e1398]
                      - heading "Presort Options" [level=3] [ref=e1401]
                    - generic [ref=e1404]:
                      - generic [ref=e1407]:
                        - generic [ref=e1410]:
                          - generic [ref=e1412]: PresortId
                          - generic [ref=e1415]:
                            - log [ref=e1417]
                            - generic [ref=e1418]:
                              - generic [ref=e1419]:
                                - generic [ref=e1420]: Select
                                - combobox [ref=e1422]
                              - img [ref=e1426]
                        - generic [ref=e1430]:
                          - generic [ref=e1432]: BundleNumber
                          - generic [ref=e1435]:
                            - log [ref=e1437]
                            - generic [ref=e1438]:
                              - generic [ref=e1439]:
                                - generic [ref=e1440]: Select
                                - combobox [ref=e1442]
                              - img [ref=e1446]
                        - generic [ref=e1450]:
                          - generic [ref=e1452]: ContainerNumber
                          - generic [ref=e1455]:
                            - log [ref=e1457]
                            - generic [ref=e1458]:
                              - generic [ref=e1459]:
                                - generic [ref=e1460]: Select
                                - combobox [ref=e1462]
                              - img [ref=e1466]
                        - generic [ref=e1470]:
                          - generic [ref=e1472]: Dpc
                          - generic [ref=e1475]:
                            - log [ref=e1477]
                            - generic [ref=e1478]:
                              - generic [ref=e1479]:
                                - generic [ref=e1480]: Select
                                - combobox [ref=e1482]
                              - img [ref=e1486]
                        - generic [ref=e1490]:
                          - generic [ref=e1492]: EndorsementLine
                          - generic [ref=e1495]:
                            - log [ref=e1497]
                            - generic [ref=e1498]:
                              - generic [ref=e1499]:
                                - generic [ref=e1500]: Select
                                - combobox [ref=e1502]
                              - img [ref=e1506]
                        - generic [ref=e1510]:
                          - generic [ref=e1512]: IntelligentMailBarCode
                          - generic [ref=e1515]:
                            - log [ref=e1517]
                            - generic [ref=e1518]:
                              - generic [ref=e1519]:
                                - generic [ref=e1520]: Select
                                - combobox [ref=e1522]
                              - img [ref=e1526]
                        - generic [ref=e1530]:
                          - generic [ref=e1532]: Breakmark
                          - generic [ref=e1535]:
                            - log [ref=e1537]
                            - generic [ref=e1538]:
                              - generic [ref=e1539]:
                                - generic [ref=e1540]: Select
                                - combobox [ref=e1542]
                              - img [ref=e1546]
                      - generic [ref=e1549]:
                        - generic [ref=e1552]:
                          - generic [ref=e1554]: Presort Template
                          - generic [ref=e1557]:
                            - log [ref=e1559]
                            - generic [ref=e1560]:
                              - generic [ref=e1561]:
                                - generic [ref=e1562]: Select Presort Template
                                - combobox [ref=e1564]
                              - img [ref=e1568]
                        - generic [ref=e1572]:
                          - generic [ref=e1574]: Address
                          - generic [ref=e1577]:
                            - log [ref=e1579]
                            - generic [ref=e1580]:
                              - generic [ref=e1581]:
                                - generic [ref=e1582]: Select
                                - combobox [ref=e1584]
                              - img [ref=e1588]
                        - generic [ref=e1592]:
                          - generic [ref=e1594]: Address2
                          - generic [ref=e1597]:
                            - log [ref=e1599]
                            - generic [ref=e1600]:
                              - generic [ref=e1601]:
                                - generic [ref=e1602]: Select
                                - combobox [ref=e1604]
                              - img [ref=e1608]
                        - generic [ref=e1612]:
                          - generic [ref=e1614]: City
                          - generic [ref=e1617]:
                            - log [ref=e1619]
                            - generic [ref=e1620]:
                              - generic [ref=e1621]:
                                - generic [ref=e1622]: Select
                                - combobox [ref=e1624]
                              - img [ref=e1628]
                        - generic [ref=e1632]:
                          - generic [ref=e1634]: State
                          - generic [ref=e1637]:
                            - log [ref=e1639]
                            - generic [ref=e1640]:
                              - generic [ref=e1641]:
                                - generic [ref=e1642]: Select
                                - combobox [ref=e1644]
                              - img [ref=e1648]
                        - generic [ref=e1652]:
                          - generic [ref=e1654]: Zip
                          - generic [ref=e1657]:
                            - log [ref=e1659]
                            - generic [ref=e1660]:
                              - generic [ref=e1661]:
                                - generic [ref=e1662]: Select
                                - combobox [ref=e1664]
                              - img [ref=e1668]
                        - generic [ref=e1672]:
                          - generic [ref=e1674]: Country
                          - generic [ref=e1677]:
                            - log [ref=e1679]
                            - generic [ref=e1680]:
                              - generic [ref=e1681]:
                                - generic [ref=e1682]: Select
                                - combobox [ref=e1684]
                              - img [ref=e1688]
                        - generic [ref=e1692]:
                          - generic [ref=e1694]: SequenceID
                          - generic [ref=e1697]:
                            - log [ref=e1699]
                            - generic [ref=e1700]:
                              - generic [ref=e1701]:
                                - generic [ref=e1702]: Select
                                - combobox [ref=e1704]
                              - img [ref=e1708]
                      - generic [ref=e1712]:
                        - generic [ref=e1715]:
                          - checkbox [ref=e1718] [cursor=pointer]
                          - generic [ref=e1721]: Presort Use Defaults
                        - generic [ref=e1724]:
                          - generic [ref=e1726]: label Presort Piece Height
                          - spinbutton [ref=e1728]
                        - generic [ref=e1731]:
                          - generic [ref=e1733]: Presort Piece Length
                          - spinbutton [ref=e1735]
                        - generic [ref=e1738]:
                          - generic [ref=e1740]: Presort Piece Thickness
                          - spinbutton [ref=e1742]
                        - generic [ref=e1745]:
                          - generic [ref=e1747]: Presort Piece Weight
                          - spinbutton [ref=e1749]
  - button "Open Help Chat" [ref=e1751] [cursor=pointer]:
    - img [ref=e1752]
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { BasePriceData } from './Admin_types';
  3   | import { Xpath } from '../Utilities/Xpath';
  4   | import { expect } from '@playwright/test';
  5   | 
  6   | export class BasePriceSetup {
  7   |  
  8   |   constructor(private page: Page, private xpath: any) {}
  9   | 
  10  |   async setupBasePrice(data: BasePriceData) {
  11  |     try {
  12  |       // Navigate to Products Overview
  13  | // Navigate to Products Overview
  14  | const productsOverview = this.xpath.productsOverview;
  15  | 
  16  | if (await productsOverview.isVisible()) {
  17  |   await productsOverview.click();
  18  |   console.log('Clicked Products Overview');
  19  | } else {
  20  |   console.log('Products Overview not visible, clicking fallback element');
  21  | 
  22  |   const fallback = this.xpath.product; // <-- Products icon locator from your XPath class
  23  | 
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
  76  | 
  77  |       if (isActive) {
  78  |         console.log('Product is ACTIVE. Turning OFF...');
  79  |         await statusToggle.click();
  80  | 
  81  |         await this.xpath.productAlertOK.click();
  82  |         await this.page.waitForTimeout(5000);
  83  |       }
  84  | 
  85  |       // Update product code
  86  |       const codeBox = this.xpath.ProductCodeTextBox;
> 87  |         await codeBox.click();
      |                       ^ TypeError: Cannot read properties of undefined (reading 'click')
  88  |         await codeBox.clear();
  89  |       await codeBox.fill(data.productType);
  90  | 
  91  |       // Pricing section
  92  | await this.xpath.collapseAll.click();
  93  | await this.xpath.prodPricing.click();
  94  | 
  95  |       const basePriceBox = this.xpath.BasePriceTextBox;
  96  |       await basePriceBox.click();
  97  |      for (let i = 0; i <= 5; i++) {
  98  |          await this.page.keyboard.press('Backspace');  // your code here
  99  |         }
  100 |     await basePriceBox.fill(String(data.productBasePrice));
  101 | 
  102 |       // Download price
  103 |     const downloadBox = this.xpath.downloadPrice;
  104 |          for (let i = 0; i <= 5; i++) {
  105 |          await this.page.keyboard.press('Backspace');  // your code here
  106 |         }
  107 |     await downloadBox.fill(String(data.downloadPrice));
  108 | 
  109 |       // Advanced section
  110 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  111 | 
  112 | const taxToggle = this.xpath.taxExemptCheckBox;
  113 | 
  114 | // get current state
  115 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  116 | 
  117 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  118 |   if (!isOn) {
  119 |     await taxToggle.click();
  120 |   }
  121 |   console.log('Tax Exempt set to YES');
  122 | } else {
  123 |   if (isOn) {
  124 |     await taxToggle.click();
  125 |   }
  126 |   console.log('Tax Exempt set to NO');
  127 | }
  128 |       // Save product
  129 |     await this.xpath.productInfoSave.click();
  130 |       console.log('Product Info saved');
  131 | 
  132 |       // Turn product back ON
  133 |       await statusToggle.click();
  134 |      await this.xpath.productAlertOK.click();
  135 | 
  136 |       console.log('Product Alert OK clicked');
  137 | 
  138 |       // Navigate home
  139 |      await this.xpath.adminHomeLink.click();
  140 | 
  141 |       console.log('Product setup completed:', data.productType);
  142 | 
  143 |     } catch (error: any) {
  144 |       console.error('Product Setup Failed:', error.message);
  145 |       throw error;
  146 |     }
  147 |   }
  148 | }
```