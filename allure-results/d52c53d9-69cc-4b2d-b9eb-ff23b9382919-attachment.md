# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Xmpie_User_Flow.spec.ts >> Login and Settings Test
- Location: tests\Xmpie_User_Flow.spec.ts:14:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#ProductsSearchBox')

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
            - link "Overview" [active] [ref=e68] [cursor=pointer]:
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
          - /url: https://qa-acg5.accuconnect.com/themeeditor?var=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczNzUwMzN9.LW-hopUVl68g0e7yjNZNfiPqo4sfnu3d5613x8KP06k&rt=eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJvIjoiODA5NTI4IiwidSI6IjgwOTUzNSIsImciOiIwIiwiYSI6IjEyIiwiaXNSZXNldFBhc3N3b3JkIjoiZmFsc2UiLCJleHAiOjE3NzczODIyMzN9.wFjNJjx8pJux72Bmkgxa2bz6L3N3VmQJULxIDKJa3O0uohotsz&action=editor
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
            - generic [ref=e125]: Products
        - generic [ref=e126]:
          - heading "Products" [level=1] [ref=e127]
          - generic [ref=e129]:
            - generic [ref=e133]:
              - searchbox "Search Product..." [ref=e134]
              - img [ref=e135]
            - generic [ref=e138]:
              - button "Filters" [ref=e140] [cursor=pointer]:
                - img [ref=e141]
                - generic [ref=e143]: Filters
              - button "Product" [ref=e144] [cursor=pointer]:
                - img [ref=e145]
                - generic [ref=e147]: Product
          - generic [ref=e148]:
            - table [ref=e150]:
              - rowgroup [ref=e151]:
                - row "Name Code Type Process Type Description Status Actions" [ref=e152]:
                  - columnheader "Name" [ref=e153] [cursor=pointer]
                  - columnheader "Code" [ref=e154] [cursor=pointer]
                  - columnheader "Type" [ref=e155] [cursor=pointer]
                  - columnheader "Process Type" [ref=e156] [cursor=pointer]
                  - columnheader "Description" [ref=e157] [cursor=pointer]
                  - columnheader "Status" [ref=e158] [cursor=pointer]
                  - columnheader "Actions" [ref=e159]
              - rowgroup [ref=e160]:
                - row "338668 Dynamic_Shipping with single step Dynamic Print Dynamic Order process through Ship to my address (Single personalize p ... show more" [ref=e161]:
                  - cell "338668 Dynamic_Shipping with single step" [ref=e162]:
                    - generic [ref=e163]:
                      - img "338668" [ref=e165]
                      - button "Dynamic_Shipping with single step" [ref=e167] [cursor=pointer]:
                        - generic "Dynamic_Shipping with single step" [ref=e168]
                  - cell [ref=e169]
                  - cell "Dynamic" [ref=e170]:
                    - generic [ref=e172]: Dynamic
                  - cell "Print" [ref=e173]:
                    - generic [ref=e175]: Print
                  - cell "Dynamic Order process through Ship to my address (Single personalize p ... show more" [ref=e176]:
                    - generic [ref=e178]:
                      - generic [ref=e179]:
                        - text: D
                        - text: "y"
                        - text: "n"
                        - text: a
                        - text: m
                        - text: i
                        - text: c
                        - text: O
                        - text: r
                        - text: d
                        - text: e
                        - text: r
                        - text: p
                        - text: r
                        - text: o
                        - text: c
                        - text: e
                        - text: s
                        - text: s
                        - text: t
                        - text: h
                        - text: r
                        - text: o
                        - text: u
                        - text: g
                        - text: h
                        - text: S
                        - text: h
                        - text: i
                        - text: p
                        - text: t
                        - text: o
                        - text: m
                        - text: "y"
                        - text: a
                        - text: d
                        - text: d
                        - text: r
                        - text: e
                        - text: s
                        - text: s
                        - text: (
                        - text: S
                        - text: i
                        - text: "n"
                        - text: g
                        - text: l
                        - text: e
                        - text: p
                        - text: e
                        - text: r
                        - text: s
                        - text: o
                        - text: "n"
                        - text: a
                        - text: l
                        - text: i
                        - text: z
                        - text: e
                        - text: p
                      - button "... show more" [ref=e180] [cursor=pointer]
                  - cell [ref=e181]:
                    - checkbox [ref=e186] [cursor=pointer]
                  - cell [ref=e187]:
                    - generic [ref=e188]:
                      - button "Edit" [ref=e189] [cursor=pointer]:
                        - img [ref=e190]
                      - button "Personalization" [ref=e193] [cursor=pointer]:
                        - img [ref=e194]
                      - button "Dials" [ref=e199] [cursor=pointer]:
                        - img [ref=e200]
                      - button "Variants" [ref=e201] [cursor=pointer]:
                        - img [ref=e202]
                      - button "More Actions" [ref=e212] [cursor=pointer]:
                        - img [ref=e213]
                - row "338706 Dynamic_Shipping with multiple step MPP3 Dynamic Print Dynamic Order flow through Ship To My address (Multiple personalize pa ... show more" [ref=e215]:
                  - cell "338706 Dynamic_Shipping with multiple step" [ref=e216]:
                    - generic [ref=e217]:
                      - img "338706" [ref=e219]
                      - button "Dynamic_Shipping with multiple step" [ref=e221] [cursor=pointer]:
                        - generic "Dynamic_Shipping with multiple step" [ref=e222]
                  - cell "MPP3" [ref=e223]:
                    - generic "MPP3" [ref=e225]
                  - cell "Dynamic" [ref=e226]:
                    - generic [ref=e228]: Dynamic
                  - cell "Print" [ref=e229]:
                    - generic [ref=e231]: Print
                  - cell "Dynamic Order flow through Ship To My address (Multiple personalize pa ... show more" [ref=e232]:
                    - generic [ref=e234]:
                      - generic [ref=e235]:
                        - text: D
                        - text: "y"
                        - text: "n"
                        - text: a
                        - text: m
                        - text: i
                        - text: c
                        - text: O
                        - text: r
                        - text: d
                        - text: e
                        - text: r
                        - text: f
                        - text: l
                        - text: o
                        - text: w
                        - text: t
                        - text: h
                        - text: r
                        - text: o
                        - text: u
                        - text: g
                        - text: h
                        - text: S
                        - text: h
                        - text: i
                        - text: p
                        - text: T
                        - text: o
                        - text: M
                        - text: "y"
                        - text: a
                        - text: d
                        - text: d
                        - text: r
                        - text: e
                        - text: s
                        - text: s
                        - text: (
                        - text: M
                        - text: u
                        - text: l
                        - text: t
                        - text: i
                        - text: p
                        - text: l
                        - text: e
                        - text: p
                        - text: e
                        - text: r
                        - text: s
                        - text: o
                        - text: "n"
                        - text: a
                        - text: l
                        - text: i
                        - text: z
                        - text: e
                        - text: p
                        - text: a
                      - button "... show more" [ref=e236] [cursor=pointer]
                  - cell [ref=e237]:
                    - checkbox [checked] [ref=e242] [cursor=pointer]
                  - cell [ref=e243]:
                    - generic [ref=e244]:
                      - button "Edit" [ref=e245] [cursor=pointer]:
                        - img [ref=e246]
                      - button "Personalization" [ref=e249] [cursor=pointer]:
                        - img [ref=e250]
                      - button "Dials" [ref=e255] [cursor=pointer]:
                        - img [ref=e256]
                      - button "History" [ref=e257] [cursor=pointer]:
                        - img [ref=e258]
                      - button "More Actions" [ref=e263] [cursor=pointer]:
                        - img [ref=e264]
                - row "338758 Dynamic_List with multiple step MP3P Dynamic Print Dynamic Order process through Select list (Multiple personalize page)" [ref=e266]:
                  - cell "338758 Dynamic_List with multiple step" [ref=e267]:
                    - generic [ref=e268]:
                      - img "338758" [ref=e270]
                      - button "Dynamic_List with multiple step" [ref=e272] [cursor=pointer]:
                        - generic "Dynamic_List with multiple step" [ref=e273]
                  - cell "MP3P" [ref=e274]:
                    - generic "MP3P" [ref=e276]
                  - cell "Dynamic" [ref=e277]:
                    - generic [ref=e279]: Dynamic
                  - cell "Print" [ref=e280]:
                    - generic [ref=e282]: Print
                  - cell "Dynamic Order process through Select list (Multiple personalize page)" [ref=e283]:
                    - generic [ref=e286]:
                      - text: D
                      - text: "y"
                      - text: "n"
                      - text: a
                      - text: m
                      - text: i
                      - text: c
                      - text: O
                      - text: r
                      - text: d
                      - text: e
                      - text: r
                      - text: p
                      - text: r
                      - text: o
                      - text: c
                      - text: e
                      - text: s
                      - text: s
                      - text: t
                      - text: h
                      - text: r
                      - text: o
                      - text: u
                      - text: g
                      - text: h
                      - text: S
                      - text: e
                      - text: l
                      - text: e
                      - text: c
                      - text: t
                      - text: l
                      - text: i
                      - text: s
                      - text: t
                      - text: (
                      - text: M
                      - text: u
                      - text: l
                      - text: t
                      - text: i
                      - text: p
                      - text: l
                      - text: e
                      - text: p
                      - text: e
                      - text: r
                      - text: s
                      - text: o
                      - text: "n"
                      - text: a
                      - text: l
                      - text: i
                      - text: z
                      - text: e
                      - text: p
                      - text: a
                      - text: g
                      - text: e
                      - text: )
                  - cell [ref=e287]:
                    - checkbox [checked] [ref=e292] [cursor=pointer]
                  - cell [ref=e293]:
                    - generic [ref=e294]:
                      - button "Edit" [ref=e295] [cursor=pointer]:
                        - img [ref=e296]
                      - button "Personalization" [ref=e299] [cursor=pointer]:
                        - img [ref=e300]
                      - button "Dials" [ref=e305] [cursor=pointer]:
                        - img [ref=e306]
                      - button "History" [ref=e307] [cursor=pointer]:
                        - img [ref=e308]
                      - button "More Actions" [ref=e313] [cursor=pointer]:
                        - img [ref=e314]
                - row "339166 Static_Shipping PS & VO Static Print Static Order flow through Product search and View Orders (PS&VO) with ... show more" [ref=e316]:
                  - cell "339166 Static_Shipping" [ref=e317]:
                    - generic [ref=e318]:
                      - img "339166" [ref=e320]
                      - button "Static_Shipping" [ref=e322] [cursor=pointer]:
                        - generic "Static_Shipping" [ref=e323]
                  - cell "PS & VO" [ref=e324]:
                    - generic "PS & VO" [ref=e326]
                  - cell "Static" [ref=e327]:
                    - generic [ref=e329]: Static
                  - cell "Print" [ref=e330]:
                    - generic [ref=e332]: Print
                  - cell "Static Order flow through Product search and View Orders (PS&VO) with ... show more" [ref=e333]:
                    - generic [ref=e335]:
                      - generic [ref=e336]:
                        - text: S
                        - text: t
                        - text: a
                        - text: t
                        - text: i
                        - text: c
                        - text: O
                        - text: r
                        - text: d
                        - text: e
                        - text: r
                        - text: f
                        - text: l
                        - text: o
                        - text: w
                        - text: t
                        - text: h
                        - text: r
                        - text: o
                        - text: u
                        - text: g
                        - text: h
                        - text: P
                        - text: r
                        - text: o
                        - text: d
                        - text: u
                        - text: c
                        - text: t
                        - text: s
                        - text: e
                        - text: a
                        - text: r
                        - text: c
                        - text: h
                        - text: a
                        - text: "n"
                        - text: d
                        - text: V
                        - text: i
                        - text: e
                        - text: w
                        - text: O
                        - text: r
                        - text: d
                        - text: e
                        - text: r
                        - text: s
                        - text: (
                        - text: P
                        - text: S
                        - text: "&"
                        - text: V
                        - text: O
                        - text: )
                        - text: w
                        - text: i
                        - text: t
                        - text: h
                      - button "... show more" [ref=e337] [cursor=pointer]
                  - cell [ref=e338]:
                    - checkbox [checked] [ref=e343] [cursor=pointer]
                  - cell [ref=e344]:
                    - generic [ref=e345]:
                      - button "Edit" [ref=e346] [cursor=pointer]:
                        - img [ref=e347]
                      - button "History" [ref=e350] [cursor=pointer]:
                        - img [ref=e351]
                      - button "Duplicate Product" [ref=e356] [cursor=pointer]:
                        - img [ref=e357]
                      - button "Delete" [ref=e360] [cursor=pointer]:
                        - img [ref=e361]
                - row "339191 Dynamic_List with Multiple step(B&F) B&F Dynamic Print Dynamic Order Flow through Select list (Multiple personalize page) bac ... show more" [ref=e364]:
                  - cell "339191 Dynamic_List with Multiple step(B&F)" [ref=e365]:
                    - generic [ref=e366]:
                      - img "339191" [ref=e368]
                      - button "Dynamic_List with Multiple step(B&F)" [ref=e370] [cursor=pointer]:
                        - generic "Dynamic_List with Multiple step(B&F)" [ref=e371]
                  - cell "B&F" [ref=e372]:
                    - generic "B&F" [ref=e374]
                  - cell "Dynamic" [ref=e375]:
                    - generic [ref=e377]: Dynamic
                  - cell "Print" [ref=e378]:
                    - generic [ref=e380]: Print
                  - cell "Dynamic Order Flow through Select list (Multiple personalize page) bac ... show more" [ref=e381]:
                    - generic [ref=e383]:
                      - generic [ref=e384]:
                        - text: D
                        - text: "y"
                        - text: "n"
                        - text: a
                        - text: m
                        - text: i
                        - text: c
                        - text: O
                        - text: r
                        - text: d
                        - text: e
                        - text: r
                        - text: F
                        - text: l
                        - text: o
                        - text: w
                        - text: t
                        - text: h
                        - text: r
                        - text: o
                        - text: u
                        - text: g
                        - text: h
                        - text: S
                        - text: e
                        - text: l
                        - text: e
                        - text: c
                        - text: t
                        - text: l
                        - text: i
                        - text: s
                        - text: t
                        - text: (
                        - text: M
                        - text: u
                        - text: l
                        - text: t
                        - text: i
                        - text: p
                        - text: l
                        - text: e
                        - text: p
                        - text: e
                        - text: r
                        - text: s
                        - text: o
                        - text: "n"
                        - text: a
                        - text: l
                        - text: i
                        - text: z
                        - text: e
                        - text: p
                        - text: a
                        - text: g
                        - text: e
                        - text: )
                        - text: b
                        - text: a
                        - text: c
                      - button "... show more" [ref=e385] [cursor=pointer]
                  - cell [ref=e386]:
                    - checkbox [checked] [ref=e391] [cursor=pointer]
                  - cell [ref=e392]:
                    - generic [ref=e393]:
                      - button "Edit" [ref=e394] [cursor=pointer]:
                        - img [ref=e395]
                      - button "Personalization" [ref=e398] [cursor=pointer]:
                        - img [ref=e399]
                      - button "Dials" [ref=e404] [cursor=pointer]:
                        - img [ref=e405]
                      - button "History" [ref=e406] [cursor=pointer]:
                        - img [ref=e407]
                      - button "More Actions" [ref=e412] [cursor=pointer]:
                        - img [ref=e413]
                - row "433777 Dynamic xmpie_AT Dynamic xmpie_AT Dynamic Print Dynamic Order process for XMPIE" [ref=e415]:
                  - cell "433777 Dynamic xmpie_AT" [ref=e416]:
                    - generic [ref=e417]:
                      - img "433777" [ref=e419]
                      - button "Dynamic xmpie_AT" [ref=e421] [cursor=pointer]:
                        - generic "Dynamic xmpie_AT" [ref=e422]
                  - cell "Dynamic xmpie_AT" [ref=e423]:
                    - generic "Dynamic xmpie_AT" [ref=e425]
                  - cell "Dynamic" [ref=e426]:
                    - generic [ref=e428]: Dynamic
                  - cell "Print" [ref=e429]:
                    - generic [ref=e431]: Print
                  - cell "Dynamic Order process for XMPIE" [ref=e432]:
                    - generic [ref=e435]:
                      - text: D
                      - text: "y"
                      - text: "n"
                      - text: a
                      - text: m
                      - text: i
                      - text: c
                      - text: O
                      - text: r
                      - text: d
                      - text: e
                      - text: r
                      - text: p
                      - text: r
                      - text: o
                      - text: c
                      - text: e
                      - text: s
                      - text: s
                      - text: f
                      - text: o
                      - text: r
                      - text: X
                      - text: M
                      - text: P
                      - text: I
                      - text: E
                  - cell [ref=e436]:
                    - checkbox [checked] [ref=e441] [cursor=pointer]
                  - cell [ref=e442]:
                    - generic [ref=e443]:
                      - button "Edit" [ref=e444] [cursor=pointer]:
                        - img [ref=e445]
                      - button "Personalization" [ref=e448] [cursor=pointer]:
                        - img [ref=e449]
                      - button "Dials" [ref=e454] [cursor=pointer]:
                        - img [ref=e455]
                      - button "History" [ref=e456] [cursor=pointer]:
                        - img [ref=e457]
                      - button "More Actions" [ref=e462] [cursor=pointer]:
                        - img [ref=e463]
                - row "525866 POD Oderflow POD PodTemplate Print POD Oderflow" [ref=e465]:
                  - cell "525866 POD Oderflow" [ref=e466]:
                    - generic [ref=e467]:
                      - img "525866" [ref=e469]
                      - button "POD Oderflow" [ref=e471] [cursor=pointer]:
                        - generic "POD Oderflow" [ref=e472]
                  - cell "POD" [ref=e473]:
                    - generic "POD" [ref=e475]
                  - cell "PodTemplate" [ref=e476]:
                    - generic [ref=e478]: PodTemplate
                  - cell "Print" [ref=e479]:
                    - generic [ref=e481]: Print
                  - cell "POD Oderflow" [ref=e482]:
                    - generic [ref=e485]:
                      - text: P
                      - text: O
                      - text: D
                      - text: O
                      - text: d
                      - text: e
                      - text: r
                      - text: f
                      - text: l
                      - text: o
                      - text: w
                  - cell [ref=e486]:
                    - checkbox [checked] [ref=e491] [cursor=pointer]
                  - cell [ref=e492]:
                    - generic [ref=e493]:
                      - button "Edit" [ref=e494] [cursor=pointer]:
                        - img [ref=e495]
                      - button "History" [ref=e498] [cursor=pointer]:
                        - img [ref=e499]
                      - button "Duplicate Product" [ref=e504] [cursor=pointer]:
                        - img [ref=e505]
                      - button "Delete" [ref=e508] [cursor=pointer]:
                        - img [ref=e509]
                - row "525892 Static Inventory Order flow SIOF Static Inventory Static Inventory Order flow" [ref=e512]:
                  - cell "525892 Static Inventory Order flow" [ref=e513]:
                    - generic [ref=e514]:
                      - img "525892" [ref=e516]
                      - button "Static Inventory Order flow" [ref=e518] [cursor=pointer]:
                        - generic "Static Inventory Order flow" [ref=e519]
                  - cell "SIOF" [ref=e520]:
                    - generic "SIOF" [ref=e522]
                  - cell "Static" [ref=e523]:
                    - generic [ref=e525]: Static
                  - cell "Inventory" [ref=e526]:
                    - generic [ref=e528]: Inventory
                  - cell "Static Inventory Order flow" [ref=e529]:
                    - generic [ref=e532]:
                      - text: S
                      - text: t
                      - text: a
                      - text: t
                      - text: i
                      - text: c
                      - text: I
                      - text: "n"
                      - text: v
                      - text: e
                      - text: "n"
                      - text: t
                      - text: o
                      - text: r
                      - text: "y"
                      - text: O
                      - text: r
                      - text: d
                      - text: e
                      - text: r
                      - text: f
                      - text: l
                      - text: o
                      - text: w
                  - cell [ref=e533]:
                    - checkbox [checked] [ref=e538] [cursor=pointer]
                  - cell [ref=e539]:
                    - generic [ref=e540]:
                      - button "Edit" [ref=e541] [cursor=pointer]:
                        - img [ref=e542]
                      - button "History" [ref=e545] [cursor=pointer]:
                        - img [ref=e546]
                      - button "Duplicate Product" [ref=e551] [cursor=pointer]:
                        - img [ref=e552]
                      - button "Delete" [ref=e555] [cursor=pointer]:
                        - img [ref=e556]
                - row "525910 PunchIn Punchin Print PunchIn" [ref=e559]:
                  - cell "525910 PunchIn" [ref=e560]:
                    - generic [ref=e561]:
                      - img "525910" [ref=e563]
                      - button "PunchIn" [ref=e565] [cursor=pointer]:
                        - generic "PunchIn" [ref=e566]
                  - cell [ref=e567]
                  - cell "Punchin" [ref=e568]:
                    - generic [ref=e570]: Punchin
                  - cell "Print" [ref=e571]:
                    - generic [ref=e573]: Print
                  - cell "PunchIn" [ref=e574]:
                    - generic [ref=e577]:
                      - text: P
                      - text: u
                      - text: "n"
                      - text: c
                      - text: h
                      - text: I
                      - text: "n"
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
                    - generic [ref=e622]:
                      - text: c
                      - text: h
                      - text: i
                      - text: l
                      - text: i
                      - text: t
                      - text: e
                      - text: m
                      - text: p
                      - text: l
                      - text: a
                      - text: t
                      - text: e
                  - cell [ref=e623]:
                    - checkbox [checked] [ref=e628] [cursor=pointer]
                  - cell [ref=e629]:
                    - generic [ref=e630]:
                      - button "Edit" [ref=e631] [cursor=pointer]:
                        - img [ref=e632]
                      - button "Personalization" [ref=e635] [cursor=pointer]:
                        - img [ref=e636]
                      - button "Dials" [ref=e641] [cursor=pointer]:
                        - img [ref=e642]
                      - button "History" [ref=e643] [cursor=pointer]:
                        - img [ref=e644]
                      - button "More Actions" [ref=e649] [cursor=pointer]:
                        - img [ref=e650]
            - generic [ref=e653]:
              - generic [ref=e654]:
                - generic [ref=e655]:
                  - generic [ref=e656]: "Rows per page:"
                  - combobox [ref=e657]:
                    - option "5"
                    - option "10" [selected]
                    - option "20"
                    - option "50"
                    - option "100"
                - generic [ref=e658]: 1-10 of 16
              - generic [ref=e659]:
                - button "First Page" [disabled] [ref=e660]:
                  - img [ref=e661]
                - button "Previous Page" [disabled] [ref=e664]:
                  - img [ref=e665]
                - generic [ref=e667]:
                  - button "1" [ref=e668] [cursor=pointer]
                  - button "2" [ref=e669] [cursor=pointer]
                - button "Next Page" [ref=e670] [cursor=pointer]:
                  - img [ref=e671]
                - button "Last Page" [ref=e673] [cursor=pointer]:
                  - img [ref=e674]
  - button "Open Help Chat" [ref=e678] [cursor=pointer]:
    - img [ref=e679]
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
> 36  |       await this.page.locator('#ProductsSearchBox').fill(data.productType);
      |                                                     ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  37  |       await this.page.locator('#EditLink').click();
  38  | 
  39  |       // Product status
  40  |       const statusCheckbox = this.xpath.ProductStatus;
  41  |       const isActive = await statusCheckbox.isChecked();
  42  | 
  43  |       console.log('Checkbox selected:', isActive);
  44  | 
  45  |       if (isActive) {
  46  |         console.log('Product is ACTIVE. Turning OFF...');
  47  |         await statusCheckbox.click();
  48  | 
  49  |         await this.xpath.productAlertOK.click();
  50  |         await this.page.waitForTimeout(5000);
  51  |       }
  52  | 
  53  |       // Update product code
  54  |       const codeBox = this.xpath.ProductCodeTextBox;
  55  |         await codeBox.click();
  56  |       await codeBox.fill(data.productType);
  57  | 
  58  |       // Pricing section
  59  | await this.xpath.collapseAll.click();
  60  | await this.xpath.prodPricing.click();
  61  | 
  62  |       const basePriceBox = this.xpath.BasePriceTextBox;
  63  |       await basePriceBox.click();
  64  |     await basePriceBox.fill(String(data.productBasePrice));
  65  | 
  66  | 
  67  |       // Download price
  68  |     const downloadBox = this.xpath.downloadPrice;
  69  |     await downloadBox.fill(String(data.downloadPrice));
  70  | 
  71  |       // Advanced section
  72  |       await this.page.locator("//button[normalize-space()='+ Show Advanced']").click();
  73  | 
  74  | const taxToggle = this.xpath.taxExemptCheckBox;
  75  | 
  76  | // get current state
  77  | const isOn = (await taxToggle.getAttribute('aria-checked')) === 'true';
  78  | 
  79  | if (data.isTaxExempt.toUpperCase() === 'YES') {
  80  |   if (!isOn) {
  81  |     await taxToggle.click();
  82  |   }
  83  |   console.log('Tax Exempt set to YES');
  84  | } else {
  85  |   if (isOn) {
  86  |     await taxToggle.click();
  87  |   }
  88  |   console.log('Tax Exempt set to NO');
  89  | }
  90  |       // Save product
  91  |     await this.xpath.productInfoSave.click();
  92  |       console.log('Product Info saved');
  93  | 
  94  |       // Turn product back ON
  95  |       await statusCheckbox.click();
  96  |      await this.xpath.productAlertOK.click();
  97  | 
  98  |       console.log('Product Alert OK clicked');
  99  | 
  100 |       // Navigate home
  101 |      await this.xpath.adminHomeLink.click();
  102 | 
  103 |       console.log('Product setup completed:', data.productType);
  104 | 
  105 |     } catch (error: any) {
  106 |       console.error('Product Setup Failed:', error.message);
  107 |       throw error;
  108 |     }
  109 |   }
  110 | }
```