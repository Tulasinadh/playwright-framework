# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('//button[@title=\'Edit\']//*[name()=\'svg\']') resolved to 10 elements:
    1) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka getByRole('button', { name: 'Edit' }).first()
    2) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka getByRole('button', { name: 'Edit' }).nth(1)
    3) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka getByRole('button', { name: 'Edit' }).nth(2)
    4) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka getByRole('button', { name: 'Edit' }).nth(3)
    5) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka getByRole('button', { name: 'Edit' }).nth(4)
    6) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka getByRole('button', { name: 'Edit' }).nth(5)
    7) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka locator('tr:nth-child(7) > .px-4 > .relative > button').first()
    8) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka locator('tr:nth-child(8) > .px-4 > .relative > button').first()
    9) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka locator('tr:nth-child(9) > .px-4 > .relative > button').first()
    10) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-square-pen icon-sm">…</svg> aka locator('tr:nth-child(10) > .px-4 > .relative > button').first()

Call log:
  - waiting for locator('//button[@title=\'Edit\']//*[name()=\'svg\']')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - paragraph [ref=e6]: General configuration saved successfully
    - button [ref=e7] [cursor=pointer]:
      - img [ref=e8]
  - generic [ref=e11]:
    - generic [ref=e13]:
      - generic [ref=e14]:
        - img "Logo" [ref=e17] [cursor=pointer]
        - button [ref=e18] [cursor=pointer]
      - navigation [ref=e19]:
        - generic [ref=e20]:
          - link "Home" [ref=e22] [cursor=pointer]:
            - /url: /admin
            - img [ref=e23]
            - generic [ref=e26]: Home
          - link "Settings" [ref=e28] [cursor=pointer]:
            - /url: /admin/settings
            - img [ref=e29]
            - generic [ref=e32]: Settings
          - button "Orders" [ref=e35] [cursor=pointer]:
            - generic [ref=e36]:
              - img [ref=e37]
              - generic [ref=e41]: Orders
            - img [ref=e42]
          - button "Users" [ref=e46] [cursor=pointer]:
            - generic [ref=e47]:
              - img [ref=e48]
              - generic [ref=e53]: Users
            - img [ref=e54]
          - button "Analytics" [ref=e58] [cursor=pointer]:
            - generic [ref=e59]:
              - img [ref=e60]
              - generic [ref=e61]: Analytics
            - img [ref=e62]
          - generic [ref=e65]:
            - button "Products" [ref=e66] [cursor=pointer]:
              - generic [ref=e67]:
                - img [ref=e68]
                - generic [ref=e72]: Products
              - img [ref=e73]
            - generic [ref=e75]:
              - link "Overview" [ref=e76] [cursor=pointer]:
                - /url: /admin/products
              - link "Variant Options" [ref=e77] [cursor=pointer]:
                - /url: /admin/variant
              - link "Promotions" [ref=e78] [cursor=pointer]:
                - /url: /admin/promotions
              - link "Add-ons" [ref=e79] [cursor=pointer]:
                - /url: /admin/addOns
              - link "Pricing" [ref=e80] [cursor=pointer]:
                - /url: /admin/pricing
              - link "Postage Pricing" [ref=e81] [cursor=pointer]:
                - /url: /admin/postagePricing
              - link "Categories" [ref=e82] [cursor=pointer]:
                - /url: /admin/categories
              - link "Asset Sources" [ref=e83] [cursor=pointer]:
                - /url: /admin/assetsources
              - link "Attributes" [ref=e84] [cursor=pointer]:
                - /url: /admin/attributes/product
              - link "Product Quick Update" [ref=e85] [cursor=pointer]:
                - /url: /admin/quickupdate
              - link "Global Value List" [ref=e86] [cursor=pointer]:
                - /url: /admin/globalValueList
          - link "Themes" [ref=e88] [cursor=pointer]:
            - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzU2Nzh9.qA_z59BXe3g6BBia7NQTuAN-ZeI2b7S9TkAkOWoZC-s&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODI4Nzh9.7VWcrU6s9eIIffxECg7YEIIAjC7Zl0Sn2jGKRNgFZuUzzytewu&action=editor
            - img [ref=e89]
            - generic [ref=e95]: Themes
      - button "Show less" [ref=e97] [cursor=pointer]:
        - img [ref=e98]
    - generic [ref=e101]:
      - banner [ref=e102]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - generic [ref=e107]:
              - generic:
                - img
              - searchbox "Search paths..." [ref=e108]
            - generic [ref=e110]: ACGen5_LT
          - generic [ref=e111]:
            - generic [ref=e112]: Hi, ACGen5 LoadTest
            - button "Emulate User" [ref=e113] [cursor=pointer]:
              - img [ref=e114]
            - button "Open user menu" [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: Open user menu
              - img [ref=e122]
      - main [ref=e125]:
        - generic [ref=e127]:
          - list [ref=e129]:
            - listitem [ref=e130]:
              - link "Home" [ref=e131] [cursor=pointer]:
                - /url: /admin/home
              - generic [ref=e132]: /
            - listitem [ref=e133]:
              - generic [ref=e134]: Products
          - generic [ref=e135]:
            - heading "Products" [level=1] [ref=e136]
            - generic [ref=e138]:
              - generic [ref=e142]:
                - searchbox "Search Product..." [active] [ref=e143]: Dynamic xmpie_AT
                - img [ref=e144]
              - generic [ref=e147]:
                - button "Filters" [ref=e149] [cursor=pointer]:
                  - img [ref=e150]
                  - generic [ref=e152]: Filters
                - button "Product" [ref=e153] [cursor=pointer]:
                  - img [ref=e154]
                  - generic [ref=e156]: Product
            - generic [ref=e157]:
              - table [ref=e159]:
                - rowgroup [ref=e160]:
                  - row "Name Code Type Process Type Description Status Actions" [ref=e161]:
                    - columnheader "Name" [ref=e162] [cursor=pointer]
                    - columnheader "Code" [ref=e163] [cursor=pointer]
                    - columnheader "Type" [ref=e164] [cursor=pointer]
                    - columnheader "Process Type" [ref=e165] [cursor=pointer]
                    - columnheader "Description" [ref=e166] [cursor=pointer]
                    - columnheader "Status" [ref=e167] [cursor=pointer]
                    - columnheader "Actions" [ref=e168]
                - rowgroup [ref=e169]:
                  - row "338668 Dynamic_Shipping with single step Dynamic Print Dynamic Order process through Ship to my address (Single personalize p ... show more" [ref=e170]:
                    - cell "338668 Dynamic_Shipping with single step" [ref=e171]:
                      - generic [ref=e172]:
                        - img "338668" [ref=e174]
                        - button "Dynamic_Shipping with single step" [ref=e176] [cursor=pointer]:
                          - generic "Dynamic_Shipping with single step" [ref=e177]
                    - cell [ref=e178]
                    - cell "Dynamic" [ref=e179]:
                      - generic [ref=e181]: Dynamic
                    - cell "Print" [ref=e182]:
                      - generic [ref=e184]: Print
                    - cell "Dynamic Order process through Ship to my address (Single personalize p ... show more" [ref=e185]:
                      - generic [ref=e187]:
                        - text: Dynamic Order process through Ship to my address (Single personalize p
                        - button "... show more" [ref=e188] [cursor=pointer]
                    - cell [ref=e189]:
                      - checkbox [ref=e194] [cursor=pointer]
                    - cell [ref=e195]:
                      - generic [ref=e196]:
                        - button "Edit" [ref=e197] [cursor=pointer]:
                          - img [ref=e198]
                        - button "Personalization" [ref=e201] [cursor=pointer]:
                          - img [ref=e202]
                        - button "Dials" [ref=e207] [cursor=pointer]:
                          - img [ref=e208]
                        - button "Variants" [ref=e209] [cursor=pointer]:
                          - img [ref=e210]
                        - button "More Actions" [ref=e220] [cursor=pointer]:
                          - img [ref=e221]
                  - row "338706 Dynamic_Shipping with multiple step MPP3 Dynamic Print Dynamic Order flow through Ship To My address (Multiple personalize pa ... show more" [ref=e223]:
                    - cell "338706 Dynamic_Shipping with multiple step" [ref=e224]:
                      - generic [ref=e225]:
                        - img "338706" [ref=e227]
                        - button "Dynamic_Shipping with multiple step" [ref=e229] [cursor=pointer]:
                          - generic "Dynamic_Shipping with multiple step" [ref=e230]
                    - cell "MPP3" [ref=e231]:
                      - generic "MPP3" [ref=e233]
                    - cell "Dynamic" [ref=e234]:
                      - generic [ref=e236]: Dynamic
                    - cell "Print" [ref=e237]:
                      - generic [ref=e239]: Print
                    - cell "Dynamic Order flow through Ship To My address (Multiple personalize pa ... show more" [ref=e240]:
                      - generic [ref=e242]:
                        - text: Dynamic Order flow through Ship To My address (Multiple personalize pa
                        - button "... show more" [ref=e243] [cursor=pointer]
                    - cell [ref=e244]:
                      - checkbox [checked] [ref=e249] [cursor=pointer]
                    - cell [ref=e250]:
                      - generic [ref=e251]:
                        - button "Edit" [ref=e252] [cursor=pointer]:
                          - img [ref=e253]
                        - button "Personalization" [ref=e256] [cursor=pointer]:
                          - img [ref=e257]
                        - button "Dials" [ref=e262] [cursor=pointer]:
                          - img [ref=e263]
                        - button "History" [ref=e264] [cursor=pointer]:
                          - img [ref=e265]
                        - button "More Actions" [ref=e270] [cursor=pointer]:
                          - img [ref=e271]
                  - row "338758 Dynamic_List with multiple step MP3P Dynamic Print Dynamic Order process through Select list (Multiple personalize page)" [ref=e273]:
                    - cell "338758 Dynamic_List with multiple step" [ref=e274]:
                      - generic [ref=e275]:
                        - img "338758" [ref=e277]
                        - button "Dynamic_List with multiple step" [ref=e279] [cursor=pointer]:
                          - generic "Dynamic_List with multiple step" [ref=e280]
                    - cell "MP3P" [ref=e281]:
                      - generic "MP3P" [ref=e283]
                    - cell "Dynamic" [ref=e284]:
                      - generic [ref=e286]: Dynamic
                    - cell "Print" [ref=e287]:
                      - generic [ref=e289]: Print
                    - cell "Dynamic Order process through Select list (Multiple personalize page)" [ref=e290]:
                      - generic [ref=e292]: Dynamic Order process through Select list (Multiple personalize page)
                    - cell [ref=e293]:
                      - checkbox [checked] [ref=e298] [cursor=pointer]
                    - cell [ref=e299]:
                      - generic [ref=e300]:
                        - button "Edit" [ref=e301] [cursor=pointer]:
                          - img [ref=e302]
                        - button "Personalization" [ref=e305] [cursor=pointer]:
                          - img [ref=e306]
                        - button "Dials" [ref=e311] [cursor=pointer]:
                          - img [ref=e312]
                        - button "History" [ref=e313] [cursor=pointer]:
                          - img [ref=e314]
                        - button "More Actions" [ref=e319] [cursor=pointer]:
                          - img [ref=e320]
                  - row "339166 Static_Shipping PS & VO Static Print Static Order flow through Product search and View Orders (PS&VO) with ... show more" [ref=e322]:
                    - cell "339166 Static_Shipping" [ref=e323]:
                      - generic [ref=e324]:
                        - img "339166" [ref=e326]
                        - button "Static_Shipping" [ref=e328] [cursor=pointer]:
                          - generic "Static_Shipping" [ref=e329]
                    - cell "PS & VO" [ref=e330]:
                      - generic "PS & VO" [ref=e332]
                    - cell "Static" [ref=e333]:
                      - generic [ref=e335]: Static
                    - cell "Print" [ref=e336]:
                      - generic [ref=e338]: Print
                    - cell "Static Order flow through Product search and View Orders (PS&VO) with ... show more" [ref=e339]:
                      - generic [ref=e341]:
                        - text: Static Order flow through Product search and View Orders (PS&VO) with
                        - button "... show more" [ref=e342] [cursor=pointer]
                    - cell [ref=e343]:
                      - checkbox [checked] [ref=e348] [cursor=pointer]
                    - cell [ref=e349]:
                      - generic [ref=e350]:
                        - button "Edit" [ref=e351] [cursor=pointer]:
                          - img [ref=e352]
                        - button "History" [ref=e355] [cursor=pointer]:
                          - img [ref=e356]
                        - button "Duplicate Product" [ref=e361] [cursor=pointer]:
                          - img [ref=e362]
                        - button "Delete" [ref=e365] [cursor=pointer]:
                          - img [ref=e366]
                  - row "339191 Dynamic_List with Multiple step(B&F) B&F Dynamic Print Dynamic Order Flow through Select list (Multiple personalize page) bac ... show more" [ref=e369]:
                    - cell "339191 Dynamic_List with Multiple step(B&F)" [ref=e370]:
                      - generic [ref=e371]:
                        - img "339191" [ref=e373]
                        - button "Dynamic_List with Multiple step(B&F)" [ref=e375] [cursor=pointer]:
                          - generic "Dynamic_List with Multiple step(B&F)" [ref=e376]
                    - cell "B&F" [ref=e377]:
                      - generic "B&F" [ref=e379]
                    - cell "Dynamic" [ref=e380]:
                      - generic [ref=e382]: Dynamic
                    - cell "Print" [ref=e383]:
                      - generic [ref=e385]: Print
                    - cell "Dynamic Order Flow through Select list (Multiple personalize page) bac ... show more" [ref=e386]:
                      - generic [ref=e388]:
                        - text: Dynamic Order Flow through Select list (Multiple personalize page) bac
                        - button "... show more" [ref=e389] [cursor=pointer]
                    - cell [ref=e390]:
                      - checkbox [checked] [ref=e395] [cursor=pointer]
                    - cell [ref=e396]:
                      - generic [ref=e397]:
                        - button "Edit" [ref=e398] [cursor=pointer]:
                          - img [ref=e399]
                        - button "Personalization" [ref=e402] [cursor=pointer]:
                          - img [ref=e403]
                        - button "Dials" [ref=e408] [cursor=pointer]:
                          - img [ref=e409]
                        - button "History" [ref=e410] [cursor=pointer]:
                          - img [ref=e411]
                        - button "More Actions" [ref=e416] [cursor=pointer]:
                          - img [ref=e417]
                  - row "433777 Dynamic xmpie_AT Dynamic xmpie_AT Dynamic Print Dynamic Order process for XMPIE" [ref=e419]:
                    - cell "433777 Dynamic xmpie_AT" [ref=e420]:
                      - generic [ref=e421]:
                        - img "433777" [ref=e423]
                        - button "Dynamic xmpie_AT" [ref=e425] [cursor=pointer]:
                          - generic "Dynamic xmpie_AT" [ref=e426]
                    - cell "Dynamic xmpie_AT" [ref=e427]:
                      - generic "Dynamic xmpie_AT" [ref=e429]
                    - cell "Dynamic" [ref=e430]:
                      - generic [ref=e432]: Dynamic
                    - cell "Print" [ref=e433]:
                      - generic [ref=e435]: Print
                    - cell "Dynamic Order process for XMPIE" [ref=e436]:
                      - generic [ref=e438]: Dynamic Order process for XMPIE
                    - cell [ref=e439]:
                      - checkbox [checked] [ref=e444] [cursor=pointer]
                    - cell [ref=e445]:
                      - generic [ref=e446]:
                        - button "Edit" [ref=e447] [cursor=pointer]:
                          - img [ref=e448]
                        - button "Personalization" [ref=e451] [cursor=pointer]:
                          - img [ref=e452]
                        - button "Dials" [ref=e457] [cursor=pointer]:
                          - img [ref=e458]
                        - button "History" [ref=e459] [cursor=pointer]:
                          - img [ref=e460]
                        - button "More Actions" [ref=e465] [cursor=pointer]:
                          - img [ref=e466]
                  - row "525866 POD Oderflow POD PodTemplate Print POD Oderflow" [ref=e468]:
                    - cell "525866 POD Oderflow" [ref=e469]:
                      - generic [ref=e470]:
                        - img "525866" [ref=e472]
                        - button "POD Oderflow" [ref=e474] [cursor=pointer]:
                          - generic "POD Oderflow" [ref=e475]
                    - cell "POD" [ref=e476]:
                      - generic "POD" [ref=e478]
                    - cell "PodTemplate" [ref=e479]:
                      - generic [ref=e481]: PodTemplate
                    - cell "Print" [ref=e482]:
                      - generic [ref=e484]: Print
                    - cell "POD Oderflow" [ref=e485]:
                      - generic [ref=e487]: POD Oderflow
                    - cell [ref=e488]:
                      - checkbox [checked] [ref=e493] [cursor=pointer]
                    - cell [ref=e494]:
                      - generic [ref=e495]:
                        - button "Edit" [ref=e496] [cursor=pointer]:
                          - img [ref=e497]
                        - button "History" [ref=e500] [cursor=pointer]:
                          - img [ref=e501]
                        - button "Duplicate Product" [ref=e506] [cursor=pointer]:
                          - img [ref=e507]
                        - button "Delete" [ref=e510] [cursor=pointer]:
                          - img [ref=e511]
                  - row "525892 Static Inventory Order flow SIOF Static Inventory Static Inventory Order flow" [ref=e514]:
                    - cell "525892 Static Inventory Order flow" [ref=e515]:
                      - generic [ref=e516]:
                        - img "525892" [ref=e518]
                        - button "Static Inventory Order flow" [ref=e520] [cursor=pointer]:
                          - generic "Static Inventory Order flow" [ref=e521]
                    - cell "SIOF" [ref=e522]:
                      - generic "SIOF" [ref=e524]
                    - cell "Static" [ref=e525]:
                      - generic [ref=e527]: Static
                    - cell "Inventory" [ref=e528]:
                      - generic [ref=e530]: Inventory
                    - cell "Static Inventory Order flow" [ref=e531]:
                      - generic [ref=e533]: Static Inventory Order flow
                    - cell [ref=e534]:
                      - checkbox [checked] [ref=e539] [cursor=pointer]
                    - cell [ref=e540]:
                      - generic [ref=e541]:
                        - button "Edit" [ref=e542] [cursor=pointer]:
                          - img [ref=e543]
                        - button "History" [ref=e546] [cursor=pointer]:
                          - img [ref=e547]
                        - button "Duplicate Product" [ref=e552] [cursor=pointer]:
                          - img [ref=e553]
                        - button "Delete" [ref=e556] [cursor=pointer]:
                          - img [ref=e557]
                  - row "525910 PunchIn Punchin Print PunchIn" [ref=e560]:
                    - cell "525910 PunchIn" [ref=e561]:
                      - generic [ref=e562]:
                        - img "525910" [ref=e564]
                        - button "PunchIn" [ref=e566] [cursor=pointer]:
                          - generic "PunchIn" [ref=e567]
                    - cell [ref=e568]
                    - cell "Punchin" [ref=e569]:
                      - generic [ref=e571]: Punchin
                    - cell "Print" [ref=e572]:
                      - generic [ref=e574]: Print
                    - cell "PunchIn" [ref=e575]:
                      - generic [ref=e577]: PunchIn
                    - cell [ref=e578]:
                      - checkbox [checked] [ref=e583] [cursor=pointer]
                    - cell [ref=e584]:
                      - generic [ref=e585]:
                        - button "Edit" [ref=e586] [cursor=pointer]:
                          - img [ref=e587]
                        - button "History" [ref=e590] [cursor=pointer]:
                          - img [ref=e591]
                        - button "Duplicate Product" [ref=e596] [cursor=pointer]:
                          - img [ref=e597]
                        - button "Delete" [ref=e600] [cursor=pointer]:
                          - img [ref=e601]
                  - row "525955 Dynamic Chili Dynamic Print chili template" [ref=e604]:
                    - cell "525955 Dynamic Chili" [ref=e605]:
                      - generic [ref=e606]:
                        - img "525955" [ref=e608]
                        - button "Dynamic Chili" [ref=e610] [cursor=pointer]:
                          - generic "Dynamic Chili" [ref=e611]
                    - cell [ref=e612]
                    - cell "Dynamic" [ref=e613]:
                      - generic [ref=e615]: Dynamic
                    - cell "Print" [ref=e616]:
                      - generic [ref=e618]: Print
                    - cell "chili template" [ref=e619]:
                      - generic [ref=e621]: chili template
                    - cell [ref=e622]:
                      - checkbox [checked] [ref=e627] [cursor=pointer]
                    - cell [ref=e628]:
                      - generic [ref=e629]:
                        - button "Edit" [ref=e630] [cursor=pointer]:
                          - img [ref=e631]
                        - button "Personalization" [ref=e634] [cursor=pointer]:
                          - img [ref=e635]
                        - button "Dials" [ref=e640] [cursor=pointer]:
                          - img [ref=e641]
                        - button "History" [ref=e642] [cursor=pointer]:
                          - img [ref=e643]
                        - button "More Actions" [ref=e648] [cursor=pointer]:
                          - img [ref=e649]
              - generic [ref=e652]:
                - generic [ref=e653]:
                  - generic [ref=e654]:
                    - generic [ref=e655]: "Rows per page:"
                    - combobox [ref=e656]:
                      - option "5"
                      - option "10" [selected]
                      - option "20"
                      - option "50"
                      - option "100"
                  - generic [ref=e657]: 1-10 of 16
                - generic [ref=e658]:
                  - button "First Page" [disabled] [ref=e659]:
                    - img [ref=e660]
                  - button "Previous Page" [disabled] [ref=e663]:
                    - img [ref=e664]
                  - generic [ref=e666]:
                    - button "1" [ref=e667] [cursor=pointer]
                    - button "2" [ref=e668] [cursor=pointer]
                  - button "Next Page" [ref=e669] [cursor=pointer]:
                    - img [ref=e670]
                  - button "Last Page" [ref=e672] [cursor=pointer]:
                    - img [ref=e673]
    - button "Open Help Chat" [ref=e677] [cursor=pointer]:
      - img [ref=e678]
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
  34  | 
  35  |       // Search product
  36  |       await this.xpath.productsSearchBox.fill(data.productType);
> 37  | await this.xpath.editLink.click();
      |                           ^ Error: locator.click: Error: strict mode violation: locator('//button[@title=\'Edit\']//*[name()=\'svg\']') resolved to 10 elements:
  38  | 
  39  |       // Product status
  40  | const statusToggle = this.xpath.productStatus;
  41  | const isActive =(await statusToggle.getAttribute('aria-checked')) === 'true';
  42  |       console.log('Checkbox selected:', isActive);
  43  | 
  44  |       if (isActive) {
  45  |         console.log('Product is ACTIVE. Turning OFF...');
  46  |         await statusToggle.click();
  47  | 
  48  |         await this.xpath.productAlertOK.click();
  49  |         await this.page.waitForTimeout(5000);
  50  |       }
  51  | 
  52  |       // Update product code
  53  |       const codeBox = this.xpath.ProductCodeTextBox;
  54  |         await codeBox.click();
  55  |       await codeBox.fill(data.productType);
  56  | 
  57  |       // Pricing section
  58  | await this.xpath.collapseAll.click();
  59  | await this.xpath.prodPricing.click();
  60  | 
  61  |       const basePriceBox = this.xpath.BasePriceTextBox;
  62  |       await basePriceBox.click();
  63  |      for (let i = 0; i <= 5; i++) {
  64  |          await this.page.keyboard.press('Backspace');  // your code here
  65  |         }
  66  |     await basePriceBox.fill(String(data.productBasePrice));
  67  | 
  68  |       // Download price
  69  |     const downloadBox = this.xpath.downloadPrice;
  70  |          for (let i = 0; i <= 5; i++) {
  71  |          await this.page.keyboard.press('Backspace');  // your code here
  72  |         }
  73  |     await downloadBox.fill(String(data.downloadPrice));
  74  | 
  75  |       // Advanced section
  76  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  77  | 
  78  | const taxToggle = this.xpath.taxExemptCheckBox;
  79  | 
  80  | // get current state
  81  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  82  | 
  83  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  84  |   if (!isOn) {
  85  |     await taxToggle.click();
  86  |   }
  87  |   console.log('Tax Exempt set to YES');
  88  | } else {
  89  |   if (isOn) {
  90  |     await taxToggle.click();
  91  |   }
  92  |   console.log('Tax Exempt set to NO');
  93  | }
  94  |       // Save product
  95  |     await this.xpath.productInfoSave.click();
  96  |       console.log('Product Info saved');
  97  | 
  98  |       // Turn product back ON
  99  |       await statusToggle.click();
  100 |      await this.xpath.productAlertOK.click();
  101 | 
  102 |       console.log('Product Alert OK clicked');
  103 | 
  104 |       // Navigate home
  105 |      await this.xpath.adminHomeLink.click();
  106 | 
  107 |       console.log('Product setup completed:', data.productType);
  108 | 
  109 |     } catch (error: any) {
  110 |       console.error('Product Setup Failed:', error.message);
  111 |       throw error;
  112 |     }
  113 |   }
  114 | }
```