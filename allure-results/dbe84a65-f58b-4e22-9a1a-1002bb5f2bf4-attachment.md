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
            - link "Add-ons" [ref=e70] [cursor=pointer]:
              - /url: /admin/addOns
            - link "Pricing" [ref=e71] [cursor=pointer]:
              - /url: /admin/pricing
            - link "Postage Pricing" [ref=e72] [cursor=pointer]:
              - /url: /admin/postagePricing
            - link "Categories" [ref=e73] [cursor=pointer]:
              - /url: /admin/categories
            - link "Asset Sources" [ref=e74] [cursor=pointer]:
              - /url: /admin/assetsources
            - link "Attributes" [ref=e75] [cursor=pointer]:
              - /url: /admin/attributes/product
            - link "Product Quick Update" [ref=e76] [cursor=pointer]:
              - /url: /admin/quickupdate
            - link "Global Value List" [ref=e77] [cursor=pointer]:
              - /url: /admin/globalValueList
        - link "Themes" [ref=e79] [cursor=pointer]:
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2NzM2ODd9._mHgabGnTiar_GIkac3zsKouwou7gak8L5wlHQ-VHSU&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3Nzg2ODA4ODd9.w70iqMTUDfx6keuvWgMeTxc83EcJo04VtLq1NWhF3Tkndnmczc&action=editor
          - img [ref=e80]
          - generic [ref=e86]: Themes
    - button "Show less" [ref=e88] [cursor=pointer]:
      - img [ref=e89]
  - generic [ref=e92]:
    - banner [ref=e93]:
      - generic [ref=e95]:
        - generic [ref=e96]:
          - generic [ref=e98]:
            - generic:
              - img
            - searchbox "Search paths..." [ref=e99]
          - generic [ref=e101]: ACGen5_LT
        - generic [ref=e102]:
          - generic [ref=e103]: Hi, ACGen5 LoadTest
          - button "Emulate User" [ref=e104] [cursor=pointer]:
            - img [ref=e105]
          - button "Open user menu" [ref=e111] [cursor=pointer]:
            - generic [ref=e112]: Open user menu
            - img [ref=e113]
    - main [ref=e116]:
      - generic [ref=e118]:
        - list [ref=e120]:
          - listitem [ref=e121]:
            - link "Home" [ref=e122] [cursor=pointer]:
              - /url: /admin/home
            - generic [ref=e123]: /
          - listitem [ref=e124]:
            - link "Products" [ref=e125] [cursor=pointer]:
              - /url: /admin/products
            - generic [ref=e126]: /
          - listitem [ref=e127]:
            - generic [ref=e128]: Edit Product
        - generic [ref=e129]:
          - button "Back" [ref=e130] [cursor=pointer]:
            - img [ref=e131]
          - heading "Edit Product" [level=1] [ref=e133]
        - generic [ref=e134]:
          - generic [ref=e138]:
            - generic [ref=e139]:
              - generic [ref=e143]:
                - searchbox "Search Field..." [ref=e144]
                - img [ref=e145]
              - button "Filter Sections 8" [ref=e149] [cursor=pointer]:
                - img [ref=e150]
                - generic [ref=e152]: Filter Sections
                - generic [ref=e153]: "8"
              - button "Collapse All" [ref=e154] [cursor=pointer]
            - generic [ref=e155]:
              - button "Duplicate" [ref=e156] [cursor=pointer]:
                - generic [ref=e157]: Duplicate
              - button "Push" [ref=e158] [cursor=pointer]:
                - generic [ref=e159]: Push
              - button "Delete" [ref=e160] [cursor=pointer]:
                - generic [ref=e161]: Delete
              - button "Save" [ref=e162] [cursor=pointer]:
                - generic [ref=e163]: Save
          - generic [ref=e164]:
            - generic [ref=e165]:
              - generic [ref=e166]:
                - generic:
                  - generic:
                    - heading [level=3]
              - generic [ref=e169]:
                - generic [ref=e171]:
                  - checkbox [checked] [ref=e175] [cursor=pointer]
                  - generic [ref=e176]:
                    - generic [ref=e178]: Status
                    - paragraph [ref=e179]: Toggle to set product status as Active or Inactive
                - generic [ref=e180]:
                  - button "Dials" [ref=e181] [cursor=pointer]:
                    - img [ref=e182]
                    - generic [ref=e183]: Dials
                  - button "Personalization" [ref=e184] [cursor=pointer]:
                    - img [ref=e185]
                    - generic [ref=e190]: Personalization
                - tooltip "Modify personalization settings": Modify personalization settings
            - generic [ref=e191]:
              - generic [ref=e193] [cursor=pointer]:
                - img [ref=e194]
                - heading "Product Information" [level=3] [ref=e197]
              - generic [ref=e200]:
                - generic [ref=e202]:
                  - generic [ref=e203]:
                    - generic [ref=e204]: Name
                    - generic [ref=e205]: "*"
                  - paragraph [ref=e206]: Enter a unique product name
                  - textbox "Name" [ref=e209]: Dynamic xmpie_AT
                - generic [ref=e211]:
                  - generic [ref=e213]: Code
                  - paragraph [ref=e214]: Enter a unique product code
                  - textbox "Code" [ref=e217]: Dynamic xmpie_AT
                - generic [ref=e219]:
                  - generic [ref=e221]: Short Description
                  - paragraph [ref=e222]: Enter a product short description
                  - textbox "Short Description" [ref=e224]
                - generic [ref=e226]:
                  - generic [ref=e227]:
                    - generic [ref=e228]: Description
                    - generic [ref=e229]: "*"
                  - paragraph [ref=e230]: Enter a detailed description about product
                  - generic [ref=e235]:
                    - generic [ref=e239]:
                      - listitem "Change mode" [ref=e240]:
                        - button [ref=e241] [cursor=pointer]:
                          - img [ref=e243]
                      - listitem "Bold" [ref=e246]:
                        - button [ref=e247] [cursor=pointer]:
                          - img [ref=e249]
                      - listitem "Italic" [ref=e251]:
                        - button [ref=e252] [cursor=pointer]:
                          - img [ref=e254]
                      - listitem "Underline" [ref=e256]:
                        - button [ref=e257] [cursor=pointer]:
                          - img [ref=e259]
                      - listitem "Strike through" [ref=e261]:
                        - button [ref=e262] [cursor=pointer]:
                          - img [ref=e264]
                      - listitem "Insert Unordered List" [ref=e267]:
                        - button [ref=e268] [cursor=pointer]:
                          - img [ref=e270]
                        - img [ref=e273] [cursor=pointer]
                      - listitem "Insert Ordered List" [ref=e275]:
                        - button [ref=e276] [cursor=pointer]:
                          - img [ref=e278]
                        - img [ref=e281] [cursor=pointer]
                      - listitem "Decrease Indent" [ref=e284]:
                        - button [disabled]:
                          - generic:
                            - img
                      - listitem "Increase Indent" [ref=e285]:
                        - button [ref=e286] [cursor=pointer]:
                          - img [ref=e288]
                      - listitem "Font family" [ref=e291]:
                        - button [ref=e292] [cursor=pointer]:
                          - img [ref=e294]
                        - img [ref=e297] [cursor=pointer]
                      - listitem "Font size" [ref=e299]:
                        - button [ref=e300] [cursor=pointer]:
                          - img [ref=e302]
                        - img [ref=e305] [cursor=pointer]
                      - listitem "Fill color or set the text color" [ref=e307]:
                        - button [ref=e308] [cursor=pointer]:
                          - img [ref=e310]
                        - img [ref=e313] [cursor=pointer]
                      - listitem "Insert format block" [ref=e315]:
                        - button [ref=e316] [cursor=pointer]:
                          - img [ref=e318]
                        - img [ref=e321] [cursor=pointer]
                      - listitem "Insert Image" [ref=e324]:
                        - button [ref=e325] [cursor=pointer]:
                          - img [ref=e327]
                      - listitem "Insert table" [ref=e329]:
                        - button [ref=e330] [cursor=pointer]:
                          - img [ref=e332]
                      - listitem "Insert link" [ref=e334]:
                        - button [ref=e335] [cursor=pointer]:
                          - img [ref=e337]
                      - listitem "Insert file" [ref=e339]:
                        - button [ref=e340] [cursor=pointer]:
                          - img [ref=e342]
                      - listitem "superscript" [ref=e344]:
                        - button [ref=e345] [cursor=pointer]:
                          - img [ref=e347]
                      - listitem "subscript" [ref=e349]:
                        - button [ref=e350] [cursor=pointer]:
                          - img [ref=e352]
                      - listitem "Align" [ref=e355]:
                        - button [ref=e356] [cursor=pointer]:
                          - img [ref=e358]
                        - img [ref=e361] [cursor=pointer]
                      - listitem "Undo" [ref=e363]:
                        - button [disabled]:
                          - generic:
                            - img
                      - listitem "Redo" [ref=e364]:
                        - button [disabled]:
                          - generic:
                            - img
                      - listitem "Clear Formatting" [ref=e365]:
                        - button [ref=e366] [cursor=pointer]:
                          - img [ref=e368]
                    - paragraph [ref=e372]: Dynamic Order process for XMPIE
                - generic [ref=e374]:
                  - generic [ref=e375]:
                    - generic [ref=e376]: Category
                    - generic [ref=e377]: "*"
                  - paragraph [ref=e378]: Select one or more categories or subcategories to classify the product
                  - generic [ref=e382]:
                    - log [ref=e384]
                    - generic [ref=e385]:
                      - generic [ref=e386]:
                        - generic [ref=e387]:
                          - generic "Xmpie_Ship" [ref=e389]
                          - button "Remove Xmpie_Ship" [ref=e390] [cursor=pointer]:
                            - img [ref=e391]
                        - combobox [ref=e394]
                      - generic [ref=e395]:
                        - img [ref=e397]
                        - img [ref=e401]
                - generic [ref=e404]:
                  - generic [ref=e406]: Keyword(s)
                  - paragraph [ref=e407]: User enters a keyword in the search bar to find relevant products
                  - textbox "Comma-separated keywords" [ref=e409]
                - generic [ref=e411]:
                  - generic [ref=e413]: Product Type
                  - paragraph [ref=e414]: The type of product
                  - generic [ref=e416]: Dynamic
                - generic [ref=e418]:
                  - generic [ref=e420]: Process Type
                  - paragraph [ref=e421]: Select process type from the dropdown
                  - generic [ref=e423]: Print
                - generic [ref=e424]:
                  - generic [ref=e426]:
                    - generic [ref=e427]:
                      - generic [ref=e428]: Effective Date
                      - generic [ref=e429]: "*"
                    - paragraph [ref=e430]: Select the effective date for the product
                    - generic [ref=e434]:
                      - textbox "Select Effective date" [ref=e437]: 06/17/2025
                      - img
                  - generic [ref=e439]:
                    - generic [ref=e440]:
                      - generic [ref=e441]: Expiry Date
                      - generic [ref=e442]: "*"
                    - paragraph [ref=e443]: Select the expiry date for the product
                    - generic [ref=e447]:
                      - textbox "Select Expiry date" [ref=e450]: 05/13/2099
                      - img
            - generic [ref=e451]:
              - generic [ref=e453] [cursor=pointer]:
                - img [ref=e454]
                - heading "Media" [level=3] [ref=e457]
              - generic [ref=e460]:
                - generic [ref=e463]:
                  - generic [ref=e464]:
                    - generic [ref=e465]: Thumbnail Image
                    - generic [ref=e466]: "*"
                  - paragraph [ref=e467]: Upload a thumbnail image for the product
                  - generic [ref=e469]:
                    - generic [ref=e470]:
                      - img "NAAzADMANwA3ADYA_Thumb.jpg" [ref=e474]
                      - button "Remove" [ref=e476] [cursor=pointer]
                    - paragraph [ref=e478]: "Note: Upload a thumbnail image .png, .jpg, .jpeg, .gif, .bmp, .tif"
                - generic [ref=e481]:
                  - generic [ref=e483]: Preview Image
                  - paragraph [ref=e484]: Upload a preview image for the product
                  - generic [ref=e486]:
                    - generic [ref=e489]:
                      - img [ref=e491]
                      - generic [ref=e494]:
                        - generic [ref=e495] [cursor=pointer]:
                          - text: Upload
                          - button "Upload" [ref=e496]
                        - paragraph [ref=e497]: or drag and drop
                    - paragraph [ref=e499]: "Note: Upload a preview image .png, .jpg, .jpeg, .gif, .bmp, .tif, .pdf"
            - generic [ref=e500]:
              - generic [ref=e502] [cursor=pointer]:
                - img [ref=e503]
                - heading "Production Settings" [level=3] [ref=e506]
              - generic [ref=e508]:
                - generic [ref=e509]:
                  - generic [ref=e511]:
                    - generic [ref=e513]: Provider
                    - paragraph [ref=e514]: Select the provider type
                    - textbox [disabled] [ref=e517]: XMPie
                  - generic [ref=e519]:
                    - generic [ref=e521]: VDP Account
                    - paragraph [ref=e522]: Click Refresh to get the latest VDP Accounts
                    - textbox [disabled] [ref=e525]: QA-Accu4.x
                  - generic [ref=e527]:
                    - generic [ref=e529]: VDP Campaign
                    - paragraph [ref=e530]: Click Refresh to get the latest VDP Campaigns
                    - textbox [disabled] [ref=e533]: New House
                  - generic [ref=e535]:
                    - generic [ref=e537]: VDP Document
                    - paragraph [ref=e538]: Click Refresh to get the latest VDP Documents
                    - generic [ref=e541]:
                      - textbox [disabled] [ref=e542]: NewHouse002.indd
                      - button "Change Document" [ref=e543] [cursor=pointer]
                  - generic [ref=e545]:
                    - generic [ref=e546]:
                      - generic [ref=e547]: Production Settings
                      - generic [ref=e548]: "*"
                    - paragraph [ref=e549]: Select the production settings for the product
                    - generic [ref=e553]:
                      - log [ref=e555]
                      - generic [ref=e556]:
                        - generic [ref=e557]:
                          - generic [ref=e558]: P1
                          - combobox [ref=e560]
                        - generic [ref=e561]:
                          - img [ref=e563]
                          - img [ref=e567]
                  - generic [ref=e570]:
                    - generic [ref=e572]: Proof Format Type
                    - paragraph [ref=e573]: Choose the proof format type for the product
                    - generic [ref=e575]:
                      - radio "Pdf" [checked] [ref=e576]
                      - text: Pdf
                      - radio "Jpg" [ref=e577]
                      - text: Jpg
                  - generic [ref=e579]:
                    - checkbox [ref=e582] [cursor=pointer]
                    - generic [ref=e583]:
                      - generic [ref=e585]: Use Variants
                      - paragraph [ref=e586]: Allows configuring product variants and options (e.g., size, color)
                  - generic [ref=e588]:
                    - generic [ref=e589]:
                      - generic [ref=e590]: Fulfillment Location
                      - generic [ref=e591]: "*"
                    - paragraph [ref=e592]: Select the fulfillment location for the product
                    - generic [ref=e596]:
                      - log [ref=e598]
                      - generic [ref=e599]:
                        - generic [ref=e600]:
                          - generic [ref=e601]: FTP_print
                          - combobox [ref=e603]
                        - generic [ref=e604]:
                          - img [ref=e606]
                          - img [ref=e610]
                - button "+ Show Advanced" [ref=e612] [cursor=pointer]
            - generic [ref=e613]:
              - generic [ref=e615] [cursor=pointer]:
                - img [ref=e616]
                - heading "Additional Settings" [level=3] [ref=e619]
              - generic [ref=e621]:
                - generic [ref=e623]:
                  - generic [ref=e624]:
                    - generic [ref=e625]: Minimum Quantity
                    - generic [ref=e626]: "*"
                  - paragraph [ref=e627]: Enter the minimum quantity for the product
                  - spinbutton [ref=e629]: "1"
                - generic [ref=e631]:
                  - generic [ref=e633]: Maximum Quantity
                  - paragraph [ref=e634]: Enter the maximum quantity for the product
                  - spinbutton [ref=e636]
                - generic [ref=e638]:
                  - generic [ref=e639]:
                    - generic [ref=e640]: Lead Time In Days
                    - generic [ref=e641]: "*"
                  - paragraph [ref=e642]: Enter the lead time in days of the product to determine the delivery date
                  - generic [ref=e644]:
                    - spinbutton [ref=e645]: "0"
                    - text: in days
                - generic [ref=e647]:
                  - generic [ref=e649]: Usage Mode Type
                  - paragraph [ref=e650]: Select the usage mode type of the product
                  - generic [ref=e653]:
                    - log [ref=e655]
                    - generic [ref=e656]:
                      - generic [ref=e657]:
                        - generic [ref=e658]: Regular
                        - combobox [ref=e660]
                      - img [ref=e664]
                - generic [ref=e667]:
                  - generic [ref=e669]: Selling Unit Of Measurement
                  - paragraph [ref=e670]: Select the selling unit of measurement of the product
                  - generic [ref=e674]:
                    - log [ref=e676]
                    - generic [ref=e677]:
                      - generic [ref=e678]:
                        - generic [ref=e679]: Select UOM type
                        - combobox [ref=e681]
                      - generic [ref=e682]:
                        - img [ref=e684]
                        - img [ref=e688]
                - generic [ref=e691]:
                  - checkbox [ref=e694] [cursor=pointer]
                  - generic [ref=e695]:
                    - generic [ref=e697]: Use Shipping Address in Personalization
                    - paragraph [ref=e698]: Enable to use the shipping address in personalization of the product
                - button "+ Show Advanced" [ref=e699] [cursor=pointer]
            - generic [ref=e700]:
              - generic [ref=e702] [cursor=pointer]:
                - img [ref=e703]
                - heading "Pricing" [level=3] [ref=e706]
              - generic [ref=e708]:
                - generic [ref=e709]:
                  - generic [ref=e711]:
                    - generic [ref=e713]: Minimum Price
                    - paragraph [ref=e714]: Enter product minimum price used when item price is lower
                    - spinbutton [ref=e716]
                  - generic [ref=e718]:
                    - generic [ref=e720]: Price Markup Percent
                    - paragraph [ref=e721]: Enter the price markup percent; the system shows the item price with the added markup during the order process
                    - generic [ref=e723]:
                      - spinbutton [ref=e724]
                      - text: "%"
                  - generic [ref=e726]:
                    - generic [ref=e728]: Download Price
                    - paragraph [ref=e729]: Set the download price
                    - spinbutton [ref=e731]: "10.23"
                  - generic [ref=e733]:
                    - generic [ref=e734]:
                      - generic [ref=e735]: Pricing Options
                      - generic [ref=e736]: "*"
                    - paragraph [ref=e737]: Choose between predefined price codes or flexible product level pricing
                    - generic [ref=e738]:
                      - generic [ref=e740]:
                        - radio "Price Code" [checked] [ref=e741]
                        - text: Price Code
                        - radio "Product Level Pricing" [ref=e742]
                        - text: Product Level Pricing
                      - generic [ref=e744]:
                        - log [ref=e746]
                        - generic [ref=e747]:
                          - generic [ref=e748]:
                            - generic [ref=e749]: Price_AT
                            - combobox [ref=e751]
                          - generic [ref=e752]:
                            - img [ref=e754]
                            - img [ref=e758]
                      - generic [ref=e761]:
                        - table [ref=e763]:
                          - rowgroup [ref=e764]:
                            - row "Min Qty Max Qty Unit Price Unit Type Shipping Weight Shipping Unit Type" [ref=e765]:
                              - columnheader "Min Qty" [ref=e766] [cursor=pointer]
                              - columnheader "Max Qty" [ref=e767] [cursor=pointer]
                              - columnheader "Unit Price" [ref=e768] [cursor=pointer]
                              - columnheader "Unit Type" [ref=e769] [cursor=pointer]
                              - columnheader "Shipping Weight" [ref=e770] [cursor=pointer]
                              - columnheader "Shipping Unit Type" [ref=e771] [cursor=pointer]
                          - rowgroup [ref=e772]:
                            - row "1 10 0.00 Flat Rate 0.0000" [ref=e773]:
                              - cell "1" [ref=e774]
                              - cell "10" [ref=e775]
                              - cell "0.00" [ref=e776]
                              - cell "Flat Rate" [ref=e777]
                              - cell "0.0000" [ref=e778]
                              - cell [ref=e779]
                            - row "11 20 12.74 Per Piece 0.0000" [ref=e780]:
                              - cell "11" [ref=e781]
                              - cell "20" [ref=e782]
                              - cell "12.74" [ref=e783]
                              - cell "Per Piece" [ref=e784]
                              - cell "0.0000" [ref=e785]
                              - cell [ref=e786]
                            - row "21 30 12.74 Per Piece 0.0000" [ref=e787]:
                              - cell "21" [ref=e788]
                              - cell "30" [ref=e789]
                              - cell "12.74" [ref=e790]
                              - cell "Per Piece" [ref=e791]
                              - cell "0.0000" [ref=e792]
                              - cell [ref=e793]
                            - row "31 40 1.23 Per Piece 0.0000" [ref=e794]:
                              - cell "31" [ref=e795]
                              - cell "40" [ref=e796]
                              - cell "1.23" [ref=e797]
                              - cell "Per Piece" [ref=e798]
                              - cell "0.0000" [ref=e799]
                              - cell [ref=e800]
                            - row "41 50 12.74 Per Piece 0.0000" [ref=e801]:
                              - cell "41" [ref=e802]
                              - cell "50" [ref=e803]
                              - cell "12.74" [ref=e804]
                              - cell "Per Piece" [ref=e805]
                              - cell "0.0000" [ref=e806]
                              - cell [ref=e807]
                        - generic [ref=e809]:
                          - generic [ref=e810]:
                            - generic [ref=e811]:
                              - generic [ref=e812]: "Rows per page:"
                              - combobox [ref=e813]:
                                - option "5" [selected]
                                - option "10"
                                - option "20"
                                - option "50"
                                - option "100"
                            - generic [ref=e814]: 1-5 of 6
                          - generic [ref=e815]:
                            - button "First Page" [disabled] [ref=e816]:
                              - img [ref=e817]
                            - button "Previous Page" [disabled] [ref=e820]:
                              - img [ref=e821]
                            - generic [ref=e823]:
                              - button "1" [ref=e824] [cursor=pointer]
                              - button "2" [ref=e825] [cursor=pointer]
                            - button "Next Page" [ref=e826] [cursor=pointer]:
                              - img [ref=e827]
                            - button "Last Page" [ref=e829] [cursor=pointer]:
                              - img [ref=e830]
                - button "+ Show Advanced" [ref=e833] [cursor=pointer]
            - generic [ref=e834]:
              - generic [ref=e836] [cursor=pointer]:
                - img [ref=e837]
                - heading "Add-ons" [level=3] [ref=e840]
              - table [ref=e845]:
                - rowgroup [ref=e846]:
                  - row "Name Required Default" [ref=e847]:
                    - columnheader "Name" [ref=e848] [cursor=pointer]
                    - columnheader "Required" [ref=e849] [cursor=pointer]
                    - columnheader "Default" [ref=e850] [cursor=pointer]
                - rowgroup [ref=e851]:
                  - row "AddOn AddOn Addon Options of product Select" [ref=e852]:
                    - cell "AddOn AddOn Addon Options of product" [ref=e853]:
                      - generic [ref=e855]:
                        - checkbox [checked] [ref=e858] [cursor=pointer]
                        - generic [ref=e859]:
                          - generic [ref=e861]: AddOn
                          - paragraph [ref=e862]: AddOn Addon Options of product
                    - cell [ref=e863]:
                      - checkbox [ref=e864]
                    - cell "Select" [ref=e865]:
                      - generic [ref=e867]:
                        - log [ref=e869]
                        - generic [ref=e870]:
                          - generic [ref=e871]:
                            - generic [ref=e872]: Select
                            - combobox [ref=e874]
                          - img [ref=e878]
                  - row "AddOn1 AddOn1 Addon Options of product" [ref=e880]:
                    - cell "AddOn1 AddOn1 Addon Options of product" [ref=e881]:
                      - generic [ref=e883]:
                        - checkbox [ref=e886] [cursor=pointer]
                        - generic [ref=e887]:
                          - generic [ref=e889]: AddOn1
                          - paragraph [ref=e890]: AddOn1 Addon Options of product
                    - cell [ref=e891]:
                      - checkbox [disabled] [ref=e892]
                    - cell [ref=e893]
            - generic [ref=e894]:
              - generic [ref=e896] [cursor=pointer]:
                - img [ref=e897]
                - heading "Custom Attributes" [level=3] [ref=e900]
              - generic [ref=e902]:
                - generic [ref=e904]:
                  - generic [ref=e906]: No Of Impressions
                  - paragraph [ref=e907]: No Of Impressions
                  - textbox [ref=e909]
                - generic [ref=e911]:
                  - generic [ref=e913]: Additional Information Items
                  - paragraph [ref=e914]: Additional Information Items
                  - textbox [ref=e916]
            - generic [ref=e917]:
              - generic [ref=e919] [cursor=pointer]:
                - img [ref=e920]
                - heading "Delivery Options" [level=3] [ref=e923]
              - generic [ref=e927]:
                - generic [ref=e928]:
                  - generic [ref=e929]:
                    - generic [ref=e930]:
                      - button [ref=e931]:
                        - img [ref=e932]
                      - generic [ref=e940]:
                        - checkbox [checked] [ref=e943] [cursor=pointer]
                        - generic [ref=e944]:
                          - generic [ref=e946]: Select From Existing List
                          - paragraph [ref=e947]: Enable the Select list functionality in the user flow and allow entering a custom display name in the following text field
                    - textbox [ref=e949]
                  - generic [ref=e950]:
                    - generic [ref=e951]:
                      - button [ref=e952]:
                        - img [ref=e953]
                      - generic [ref=e961]:
                        - checkbox [checked] [ref=e964] [cursor=pointer]
                        - generic [ref=e965]:
                          - generic [ref=e967]: Drop Shipment with List
                          - paragraph [ref=e968]: Enable the drop shipment with list functionality in the user flow and allow entering a custom display name in the following text field
                    - textbox [ref=e970]
                  - generic [ref=e971]:
                    - generic [ref=e972]:
                      - button [ref=e973]:
                        - img [ref=e974]
                      - generic [ref=e982]:
                        - checkbox [checked] [ref=e985] [cursor=pointer]
                        - generic [ref=e986]:
                          - generic [ref=e988]: Upload a New List
                          - paragraph [ref=e989]: Enable list upload functionality in the user flow and allow entering a custom display name in the following text field
                    - textbox [ref=e991]
                  - generic [ref=e993]:
                    - button [ref=e994]:
                      - img [ref=e995]
                    - generic [ref=e1003]:
                      - checkbox [ref=e1006] [cursor=pointer]
                      - generic [ref=e1009]: Buy a List
                  - generic [ref=e1011]:
                    - button [ref=e1012]:
                      - img [ref=e1013]
                    - generic [ref=e1021]:
                      - checkbox [ref=e1024] [cursor=pointer]
                      - generic [ref=e1027]: Recipient DataSource
                  - generic [ref=e1029]:
                    - button [ref=e1030]:
                      - img [ref=e1031]
                    - generic [ref=e1039]:
                      - checkbox [ref=e1042] [cursor=pointer]
                      - generic [ref=e1045]: CRM List
                  - generic [ref=e1047]:
                    - button [ref=e1048]:
                      - img [ref=e1049]
                    - generic [ref=e1057]:
                      - checkbox [ref=e1060] [cursor=pointer]
                      - generic [ref=e1063]: EDDM List
                  - generic [ref=e1065]:
                    - button [ref=e1066]:
                      - img [ref=e1067]
                    - generic [ref=e1075]:
                      - checkbox [ref=e1078] [cursor=pointer]
                      - generic [ref=e1081]: Request a List
                - generic [ref=e1082]:
                  - generic [ref=e1084] [cursor=pointer]:
                    - img [ref=e1085]
                    - heading "Shipping Options" [level=3] [ref=e1088]
                  - generic [ref=e1091]:
                    - generic [ref=e1093]:
                      - generic [ref=e1095]:
                        - checkbox [checked] [ref=e1098] [cursor=pointer]
                        - generic [ref=e1099]:
                          - generic [ref=e1101]: Enable Shipping Options
                          - paragraph [ref=e1102]: Enable to display the shipping options
                      - button "Default Recipient Information" [ref=e1103] [cursor=pointer]
                    - generic [ref=e1105]:
                      - generic [ref=e1107]:
                        - checkbox [checked] [ref=e1110] [cursor=pointer]
                        - generic [ref=e1111]:
                          - generic [ref=e1113]: Ship to my Address
                          - paragraph [ref=e1114]: Enable to display 'Ship to My Address' during the order process and allow entering a custom display name in the following text field
                      - textbox [ref=e1119]
                      - generic [ref=e1122]:
                        - generic [ref=e1124]: Display Order
                        - paragraph [ref=e1125]: Enter display order for the shipping options
                        - spinbutton [ref=e1127]: "0"
                    - generic [ref=e1130]:
                      - generic [ref=e1132]: User Option
                      - paragraph [ref=e1133]: Choose user option
                      - generic [ref=e1135]:
                        - generic [ref=e1136]:
                          - radio "Print only" [ref=e1137]
                          - generic [ref=e1138]: Print only
                        - generic [ref=e1139]:
                          - radio "Download only" [ref=e1140]
                          - generic [ref=e1141]: Download only
                        - generic [ref=e1142]:
                          - radio "Print & Download" [checked] [ref=e1143]
                          - generic [ref=e1144]: Print & Download
                    - generic [ref=e1145]:
                      - generic [ref=e1147]:
                        - generic [ref=e1149]: Apply Print Quantity
                        - paragraph [ref=e1150]: Choose the number of copies to be printed at the fulfillment location
                        - generic [ref=e1152]:
                          - generic [ref=e1153]:
                            - radio "Single" [ref=e1154]
                            - generic [ref=e1155]: Single
                          - generic [ref=e1156]:
                            - radio "Entered Quantity" [checked] [ref=e1157]
                            - generic [ref=e1158]: Entered Quantity
                      - generic [ref=e1161]:
                        - generic [ref=e1163]: Weight Per Package (LBS)
                        - paragraph [ref=e1164]: Select the weight per package for the product
                        - generic [ref=e1167]:
                          - log [ref=e1169]
                          - generic [ref=e1170]:
                            - generic [ref=e1171]:
                              - generic [ref=e1172]: "25"
                              - combobox [ref=e1174]
                            - generic [ref=e1175]:
                              - img [ref=e1177]
                              - img [ref=e1181]
                - generic [ref=e1183]:
                  - generic [ref=e1184]:
                    - generic [ref=e1186] [cursor=pointer]:
                      - img [ref=e1187]
                      - heading "List Options" [level=3] [ref=e1190]
                    - generic [ref=e1193]:
                      - generic [ref=e1197]:
                        - checkbox [ref=e1201] [cursor=pointer]
                        - generic [ref=e1202]:
                          - generic [ref=e1204]: List Certification Required
                          - paragraph [ref=e1205]: Ensures that the list requires certification before processing.
                      - generic [ref=e1209]:
                        - checkbox [ref=e1213] [cursor=pointer]
                        - generic [ref=e1214]:
                          - generic [ref=e1216]: Include User Seed Data
                          - paragraph [ref=e1217]: Includes predefined test records (seed data) for tracking and validation.
                      - generic [ref=e1221]:
                        - checkbox [ref=e1225] [cursor=pointer]
                        - generic [ref=e1226]:
                          - generic [ref=e1228]: Include Master Seed List
                          - paragraph [ref=e1229]: Adds a master list of seed records for enhanced tracking
                      - generic [ref=e1233]:
                        - checkbox [ref=e1237] [cursor=pointer]
                        - generic [ref=e1238]:
                          - generic [ref=e1240]: Enable Sample Piece Option
                          - paragraph [ref=e1241]: Allows enabling sample pieces for preview before finalizing.
                      - generic [ref=e1245]:
                        - checkbox [ref=e1249] [cursor=pointer]
                        - generic [ref=e1250]:
                          - generic [ref=e1252]: Enable QR Code Tracking
                          - paragraph [ref=e1253]: Enables tracking of items using QR codes for better monitoring
                      - generic [ref=e1256]:
                        - generic [ref=e1258]: Output Filename
                        - paragraph [ref=e1259]: When a separate print file is generated for each record, this option assigns the output file name to the specified field.
                        - generic [ref=e1263] [cursor=pointer]:
                          - log [ref=e1265]
                          - generic [ref=e1266]:
                            - generic [ref=e1267]:
                              - generic [ref=e1268]: Select
                              - combobox "Select" [ref=e1270]
                            - img [ref=e1274]
                      - generic [ref=e1278]:
                        - generic [ref=e1280]: Sequential Number
                        - paragraph [ref=e1281]: When we need a coupon code for each record in the list, we generate a Sequential Number and associate it with the specified field.
                        - generic [ref=e1285] [cursor=pointer]:
                          - log [ref=e1287]
                          - generic [ref=e1288]:
                            - generic [ref=e1289]:
                              - generic [ref=e1290]: Select
                              - combobox "Select" [ref=e1292]
                            - img [ref=e1296]
                      - generic [ref=e1300]:
                        - generic [ref=e1302]: Delivery Option
                        - paragraph [ref=e1303]: Select how you want to receive the file, such as print, email, download, or other available methods.
                        - generic [ref=e1307] [cursor=pointer]:
                          - log [ref=e1309]
                          - generic [ref=e1310]:
                            - generic [ref=e1311]:
                              - generic [ref=e1312]: Select
                              - combobox "Select" [ref=e1314]
                            - img [ref=e1318]
                  - generic [ref=e1320]:
                    - generic [ref=e1322] [cursor=pointer]:
                      - img [ref=e1323]
                      - heading "Order/Batch Options" [level=3] [ref=e1326]
                    - generic [ref=e1330]:
                      - generic [ref=e1333]:
                        - generic [ref=e1335]: Order Number
                        - paragraph [ref=e1336]: Select the dial name to populate the order number in output files
                        - generic [ref=e1339]:
                          - log [ref=e1341]
                          - generic [ref=e1342]:
                            - generic [ref=e1343]:
                              - generic [ref=e1344]: Select
                              - combobox [ref=e1346]
                            - img [ref=e1350]
                      - generic [ref=e1354]:
                        - generic [ref=e1356]: Item Id
                        - paragraph [ref=e1357]: Select the dial name to populate the ItemId in output files
                        - generic [ref=e1360]:
                          - log [ref=e1362]
                          - generic [ref=e1363]:
                            - generic [ref=e1364]:
                              - generic [ref=e1365]: Select
                              - combobox [ref=e1367]
                            - img [ref=e1371]
                      - generic [ref=e1375]:
                        - generic [ref=e1377]: Item Quantity
                        - paragraph [ref=e1378]: Select the dial name to populate the item quantity in output files
                        - generic [ref=e1381]:
                          - log [ref=e1383]
                          - generic [ref=e1384]:
                            - generic [ref=e1385]:
                              - generic [ref=e1386]: Select
                              - combobox [ref=e1388]
                            - img [ref=e1392]
                  - generic [ref=e1394]:
                    - generic [ref=e1396] [cursor=pointer]:
                      - img [ref=e1397]
                      - heading "Presort Options" [level=3] [ref=e1400]
                    - generic [ref=e1403]:
                      - generic [ref=e1406]:
                        - generic [ref=e1409]:
                          - generic [ref=e1411]: PresortId
                          - generic [ref=e1414]:
                            - log [ref=e1416]
                            - generic [ref=e1417]:
                              - generic [ref=e1418]:
                                - generic [ref=e1419]: Select
                                - combobox [ref=e1421]
                              - img [ref=e1425]
                        - generic [ref=e1429]:
                          - generic [ref=e1431]: BundleNumber
                          - generic [ref=e1434]:
                            - log [ref=e1436]
                            - generic [ref=e1437]:
                              - generic [ref=e1438]:
                                - generic [ref=e1439]: Select
                                - combobox [ref=e1441]
                              - img [ref=e1445]
                        - generic [ref=e1449]:
                          - generic [ref=e1451]: ContainerNumber
                          - generic [ref=e1454]:
                            - log [ref=e1456]
                            - generic [ref=e1457]:
                              - generic [ref=e1458]:
                                - generic [ref=e1459]: Select
                                - combobox [ref=e1461]
                              - img [ref=e1465]
                        - generic [ref=e1469]:
                          - generic [ref=e1471]: Dpc
                          - generic [ref=e1474]:
                            - log [ref=e1476]
                            - generic [ref=e1477]:
                              - generic [ref=e1478]:
                                - generic [ref=e1479]: Select
                                - combobox [ref=e1481]
                              - img [ref=e1485]
                        - generic [ref=e1489]:
                          - generic [ref=e1491]: EndorsementLine
                          - generic [ref=e1494]:
                            - log [ref=e1496]
                            - generic [ref=e1497]:
                              - generic [ref=e1498]:
                                - generic [ref=e1499]: Select
                                - combobox [ref=e1501]
                              - img [ref=e1505]
                        - generic [ref=e1509]:
                          - generic [ref=e1511]: IntelligentMailBarCode
                          - generic [ref=e1514]:
                            - log [ref=e1516]
                            - generic [ref=e1517]:
                              - generic [ref=e1518]:
                                - generic [ref=e1519]: Select
                                - combobox [ref=e1521]
                              - img [ref=e1525]
                        - generic [ref=e1529]:
                          - generic [ref=e1531]: Breakmark
                          - generic [ref=e1534]:
                            - log [ref=e1536]
                            - generic [ref=e1537]:
                              - generic [ref=e1538]:
                                - generic [ref=e1539]: Select
                                - combobox [ref=e1541]
                              - img [ref=e1545]
                      - generic [ref=e1548]:
                        - generic [ref=e1551]:
                          - generic [ref=e1553]: Presort Template
                          - generic [ref=e1556]:
                            - log [ref=e1558]
                            - generic [ref=e1559]:
                              - generic [ref=e1560]:
                                - generic [ref=e1561]: Select Presort Template
                                - combobox [ref=e1563]
                              - img [ref=e1567]
                        - generic [ref=e1571]:
                          - generic [ref=e1573]: Address
                          - generic [ref=e1576]:
                            - log [ref=e1578]
                            - generic [ref=e1579]:
                              - generic [ref=e1580]:
                                - generic [ref=e1581]: Select
                                - combobox [ref=e1583]
                              - img [ref=e1587]
                        - generic [ref=e1591]:
                          - generic [ref=e1593]: Address2
                          - generic [ref=e1596]:
                            - log [ref=e1598]
                            - generic [ref=e1599]:
                              - generic [ref=e1600]:
                                - generic [ref=e1601]: Select
                                - combobox [ref=e1603]
                              - img [ref=e1607]
                        - generic [ref=e1611]:
                          - generic [ref=e1613]: City
                          - generic [ref=e1616]:
                            - log [ref=e1618]
                            - generic [ref=e1619]:
                              - generic [ref=e1620]:
                                - generic [ref=e1621]: Select
                                - combobox [ref=e1623]
                              - img [ref=e1627]
                        - generic [ref=e1631]:
                          - generic [ref=e1633]: State
                          - generic [ref=e1636]:
                            - log [ref=e1638]
                            - generic [ref=e1639]:
                              - generic [ref=e1640]:
                                - generic [ref=e1641]: Select
                                - combobox [ref=e1643]
                              - img [ref=e1647]
                        - generic [ref=e1651]:
                          - generic [ref=e1653]: Zip
                          - generic [ref=e1656]:
                            - log [ref=e1658]
                            - generic [ref=e1659]:
                              - generic [ref=e1660]:
                                - generic [ref=e1661]: Select
                                - combobox [ref=e1663]
                              - img [ref=e1667]
                        - generic [ref=e1671]:
                          - generic [ref=e1673]: Country
                          - generic [ref=e1676]:
                            - log [ref=e1678]
                            - generic [ref=e1679]:
                              - generic [ref=e1680]:
                                - generic [ref=e1681]: Select
                                - combobox [ref=e1683]
                              - img [ref=e1687]
                        - generic [ref=e1691]:
                          - generic [ref=e1693]: SequenceID
                          - generic [ref=e1696]:
                            - log [ref=e1698]
                            - generic [ref=e1699]:
                              - generic [ref=e1700]:
                                - generic [ref=e1701]: Select
                                - combobox [ref=e1703]
                              - img [ref=e1707]
                      - generic [ref=e1711]:
                        - generic [ref=e1714]:
                          - checkbox [ref=e1717] [cursor=pointer]
                          - generic [ref=e1720]: Presort Use Defaults
                        - generic [ref=e1723]:
                          - generic [ref=e1725]: label Presort Piece Height
                          - spinbutton [ref=e1727]
                        - generic [ref=e1730]:
                          - generic [ref=e1732]: Presort Piece Length
                          - spinbutton [ref=e1734]
                        - generic [ref=e1737]:
                          - generic [ref=e1739]: Presort Piece Thickness
                          - spinbutton [ref=e1741]
                        - generic [ref=e1744]:
                          - generic [ref=e1746]: Presort Piece Weight
                          - spinbutton [ref=e1748]
  - button "Open Help Chat" [ref=e1750] [cursor=pointer]:
    - img [ref=e1751]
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
  88  |       await codeBox.fill(data.productType);
  89  | 
  90  |       // Pricing section
  91  | await this.xpath.collapseAll.click();
  92  | await this.xpath.prodPricing.click();
  93  | 
  94  |       const basePriceBox = this.xpath.BasePriceTextBox;
  95  |       await basePriceBox.click();
  96  |      for (let i = 0; i <= 5; i++) {
  97  |          await this.page.keyboard.press('Backspace');  // your code here
  98  |         }
  99  |     await basePriceBox.fill(String(data.productBasePrice));
  100 | 
  101 |       // Download price
  102 |     const downloadBox = this.xpath.downloadPrice;
  103 |          for (let i = 0; i <= 5; i++) {
  104 |          await this.page.keyboard.press('Backspace');  // your code here
  105 |         }
  106 |     await downloadBox.fill(String(data.downloadPrice));
  107 | 
  108 |       // Advanced section
  109 |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  110 | 
  111 | const taxToggle = this.xpath.taxExemptCheckBox;
  112 | 
  113 | // get current state
  114 | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  115 | 
  116 | if (data.isTaxExempt.toUpperCase() === 'YES') {
  117 |   if (!isOn) {
  118 |     await taxToggle.click();
  119 |   }
  120 |   console.log('Tax Exempt set to YES');
  121 | } else {
  122 |   if (isOn) {
  123 |     await taxToggle.click();
  124 |   }
  125 |   console.log('Tax Exempt set to NO');
  126 | }
  127 |       // Save product
  128 |     await this.xpath.productInfoSave.click();
  129 |       console.log('Product Info saved');
  130 | 
  131 |       // Turn product back ON
  132 |       await statusToggle.click();
  133 |      await this.xpath.productAlertOK.click();
  134 | 
  135 |       console.log('Product Alert OK clicked');
  136 | 
  137 |       // Navigate home
  138 |      await this.xpath.adminHomeLink.click();
  139 | 
  140 |       console.log('Product setup completed:', data.productType);
  141 | 
  142 |     } catch (error: any) {
  143 |       console.error('Product Setup Failed:', error.message);
  144 |       throw error;
  145 |     }
  146 |   }
  147 | }
```