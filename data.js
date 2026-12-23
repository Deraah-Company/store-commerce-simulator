window.DERAAH_CURRICULUM = {
  "courseTitle": "أكاديمية درعه — محاكي شاشة المعارض",
  "storeInfo": {
    "storeCode": "00102PS",
    "registerId": "DOSPS1-102 - 224",
    "storeName": "معرض 102 درعه للعود - العثيم مول خريص - الرياض",
    "operatorName": "EID HASAAN SALIM",
    "operatorInitials": "WS",
    "operatorId": "11049"
  },
  "tracks": [
    {
      "id": "shifts",
      "title": "الوردية والدخول",
      "icon": "clock",
      "description": ""
    },
    {
      "id": "home",
      "title": "الصفحة الرئيسية",
      "icon": "home",
      "description": ""
    },
    {
      "id": "sales",
      "title": "حركة البيع",
      "icon": "cart",
      "description": ""
    },
    {
      "id": "returns",
      "title": "المرتجعات",
      "icon": "return",
      "description": ""
    },
    {
      "id": "advanced",
      "title": "Advanced System",
      "icon": "layers",
      "description": ""
    }
  ],
  "lessons": [
    {
      "id": "01-open-shift",
      "number": 1,
      "trackId": "shifts",
      "sourceVideo": "01 Opening and closing the work shift.mp4",
      "title": "فتح وردية جديدة وتسجيل العهدة",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "الوردية 24 ساعة من 12 منتصف الليل. تُغلق قبل 12 بـ 3 دقائق وتُفتح الجديدة بعدها.",
      "initialScreen": "signin",
      "initialState": {
        "shiftOpen": false
      },
      "steps": [
        {
          "id": "s1",
          "action": "type",
          "target": "signin-operator",
          "value": "11049",
          "label": "اكتب الـ ID",
          "narration": "واحد، اكتب الـ ID.",
          "hint": "اكتب أي ID في الخانة"
        },
        {
          "id": "s2",
          "action": "type",
          "target": "signin-password",
          "value": "11049",
          "label": "اكتب الباسورد",
          "narration": "اتنين، اكتب الباسورد.",
          "hint": "اكتب أي باسورد في الخانة"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "signin-submit",
          "label": "اضغط Sign in",
          "narration": "تلاتة، اضغط Sign in.",
          "hint": "اضغط Sign in"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "drawer-open-new-shift",
          "label": "اختر فتح وردية جديدة",
          "narration": "أربعة، اختر فتح وردية جديدة.",
          "hint": "اضغط فتح وردية جديدة"
        },
        {
          "id": "s5",
          "action": "numpad",
          "target": "start-amount-numpad",
          "value": "400",
          "label": "اكتب مبلغ العهدة واضغط إدخال",
          "narration": "خمسة، اكتب مبلغ العهدة واضغط إدخال.",
          "hint": "أدخل أي مبلغ ثم اضغط ↵"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "declare-start-save",
          "label": "اضغط حفظ",
          "narration": "ستة، اضغط حفظ لفتح الوردية.",
          "hint": "اضغط حفظ أسفل الشاشة"
        }
      ],
      "icon": "log-in"
    },
    {
      "id": "02-close-shift",
      "number": 2,
      "trackId": "shifts",
      "sourceVideo": "01 Opening and closing the work shift.mp4",
      "title": "جرد الصندوق وإغلاق الوردية",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "جرد الصندوق وحفظه شرط إلزامي قبل إغلاق الوردية.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-tender-count",
          "label": "اضغط جرد الصندوق",
          "narration": "واحد، اضغط جرد الصندوق.",
          "hint": "اضغط جرد الصندوق"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "tender-count-save",
          "label": "اضغط حفظ",
          "narration": "اتنين، اضغط حفظ في الشريط السفلي.",
          "hint": "اضغط حفظ"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "tile-close-shift",
          "label": "اضغط إغلاق الوردية",
          "narration": "تلاتة، اضغط إغلاق الوردية ليطبع Z Report تلقائياً.",
          "hint": "اضغط إغلاق الوردية"
        }
      ],
      "icon": "power"
    },
    {
      "id": "03-x-z-reports",
      "number": 3,
      "trackId": "shifts",
      "sourceVideo": "2 - x and z report.mp4",
      "title": "تقارير الوردية X و Z",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "X Report للوردية الحالية المفتوحة، و Z Report لآخر وردية مغلقة.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-x-report",
          "label": "اضغط X Report",
          "narration": "واحد، اضغط X Report لمبيعات الوردية الحالية.",
          "hint": "اضغط X Report"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "receipt-close",
          "label": "أغلق الإيصال",
          "narration": "اتنين، أغلق الإيصال.",
          "hint": "اضغط إغلاق الإيصال"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "tile-z-report",
          "label": "اضغط Z Report",
          "narration": "تلاتة، اضغط Z Report لآخر وردية مغلقة.",
          "hint": "اضغط Z Report"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "receipt-close",
          "label": "أغلق الإيصال",
          "narration": "أربعة، أغلق الإيصال.",
          "hint": "اضغط إغلاق الإيصال"
        }
      ],
      "icon": "file-text"
    },
    {
      "id": "04-password-and-printer",
      "number": 4,
      "trackId": "shifts",
      "sourceVideo": "03 Home Page Part One.mp4",
      "title": "تغيير كلمة المرور وتوصيل الطابعة",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "غيّر كلمة المرور عند استلام العمل، وفعّل Hardware Station عند توقف الطابعة.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true,
        "hardwareEnabled": false
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-change-password",
          "label": "اضغط تغيير كلمة المرور",
          "narration": "واحد، اضغط تغيير كلمة المرور.",
          "hint": "اضغط تغيير كلمة المرور"
        },
        {
          "id": "s2",
          "action": "type",
          "target": "pwd-old",
          "value": "11049",
          "label": "اكتب كلمة المرور القديمة",
          "narration": "اتنين، اكتب كلمة المرور القديمة.",
          "hint": "اكتب كلمة المرور القديمة"
        },
        {
          "id": "s3",
          "action": "type",
          "target": "pwd-new",
          "value": "123456",
          "label": "اكتب كلمة المرور الجديدة",
          "narration": "تلاتة، اكتب كلمة المرور الجديدة.",
          "hint": "اكتب كلمة المرور الجديدة"
        },
        {
          "id": "s4",
          "action": "type",
          "target": "pwd-confirm",
          "value": "123456",
          "label": "أكد كلمة المرور الجديدة",
          "narration": "أربعة، أكد كلمة المرور الجديدة.",
          "hint": "أعد كتابة كلمة المرور"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "pwd-submit",
          "label": "اضغط موافق",
          "narration": "خمسة، اضغط موافق.",
          "hint": "اضغط موافق"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "tile-hardware-station",
          "label": "اضغط Select hardware station",
          "narration": "ستة، لتوصيل الطابعة اضغط Select hardware station.",
          "hint": "اضغط Select hardware station"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "hw-manage-btn",
          "label": "اضغط إدارة",
          "narration": "سبعة، اضغط إدارة.",
          "hint": "اضغط إدارة"
        },
        {
          "id": "s8",
          "action": "toggle",
          "target": "hw-toggle",
          "label": "فعّل hardware station",
          "narration": "تمانية، فعّل مفتاح hardware station.",
          "hint": "اضغط مفتاح التفعيل"
        },
        {
          "id": "s9",
          "action": "click",
          "target": "hw-ok-btn",
          "label": "اضغط موافق",
          "narration": "تسعة، اضغط موافق لتعمل الطابعة.",
          "hint": "اضغط موافق"
        }
      ],
      "icon": "printer"
    },
    {
      "id": "05-price-check",
      "number": 5,
      "trackId": "home",
      "sourceVideo": "04 Home Page Part Two.mp4",
      "title": "التحقق من السعر",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "انتبه دائماً لحجم العطر (100 أو 150 أو 200 مل) عند اختيار الصنف.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-price-check",
          "label": "اضغط التحقق من السعر",
          "narration": "واحد، اضغط التحقق من السعر.",
          "hint": "اضغط التحقق من السعر"
        },
        {
          "id": "s2",
          "action": "numpad",
          "target": "lookup-numpad",
          "value": "1006",
          "label": "اكتب كود المنتج واضغط إدخال",
          "narration": "اتنين، اكتب كود المنتج واضغط إدخال.",
          "hint": "اكتب أي كود ثم ↵"
        },
        {
          "id": "s3",
          "action": "select_row",
          "target": "product-row-10111010111200-1006",
          "label": "اختر الصنف المطلوب",
          "narration": "تلاتة، اختر الصنف وتأكد من الحجم.",
          "hint": "اضغط على لينك أسود 200 مل"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "search-select-btn",
          "label": "اضغط تحديد",
          "narration": "أربعة، اضغط تحديد لعرض السعر.",
          "hint": "اضغط تحديد"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "nav-home",
          "label": "ارجع للرئيسية",
          "narration": "خمسة، اضغط أيقونة الرئيسية للرجوع.",
          "hint": "اضغط أيقونة الرئيسية"
        }
      ],
      "icon": "tag"
    },
    {
      "id": "06-inventory-lookup",
      "number": 6,
      "trackId": "home",
      "sourceVideo": "04 Home Page Part Two.mp4",
      "title": "بحث المخزون داخل المعرض",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "تأكد من الكمية المتوفرة في المعرض قبل التأكيد للعميل.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-inventory-lookup",
          "label": "اضغط بحث المخزون",
          "narration": "واحد، اضغط بحث المخزون.",
          "hint": "اضغط بحث المخزون"
        },
        {
          "id": "s2",
          "action": "numpad",
          "target": "lookup-numpad",
          "value": "1006",
          "label": "اكتب كود المنتج واضغط إدخال",
          "narration": "اتنين، اكتب كود المنتج واضغط إدخال.",
          "hint": "اكتب أي كود ثم ↵"
        },
        {
          "id": "s3",
          "action": "select_row",
          "target": "product-row-10111010111200-1006",
          "label": "اختر الصنف",
          "narration": "تلاتة، اختر الصنف من النتائج.",
          "hint": "اضغط على لينك أسود 200 مل"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "search-select-btn",
          "label": "اضغط تحديد",
          "narration": "أربعة، اضغط تحديد لعرض رصيد المخزون.",
          "hint": "اضغط تحديد"
        }
      ],
      "icon": "box"
    },
    {
      "id": "07-invoices-journal",
      "number": 7,
      "trackId": "home",
      "sourceVideo": "04 Home Page Part Two.mp4",
      "title": "مراجعة الفواتير والحركات",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "تعرض الشاشة فواتير آخر 8 أيام مع تفاصيل البنود والمدفوعات.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-journal",
          "label": "اضغط الفواتير والحركات",
          "narration": "واحد، اضغط الفواتير والحركات.",
          "hint": "اضغط الفواتير والحركات"
        },
        {
          "id": "s2",
          "action": "select_row",
          "target": "journal-row-DOS0101-1-0001027",
          "label": "اختر الفاتورة",
          "narration": "اتنين، اختر الفاتورة من الجدول.",
          "hint": "اضغط صف الفاتورة"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "journal-tab-payments",
          "label": "افتح تبويب المدفوعات",
          "narration": "تلاتة، اضغط المدفوعات لعرض الكاش والشبكة.",
          "hint": "اضغط المدفوعات"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "journal-print-btn",
          "label": "اضغط طباعة إيصال",
          "narration": "أربعة، اضغط طباعة إيصال لإعادة الطباعة.",
          "hint": "اضغط طباعة إيصال"
        }
      ],
      "icon": "receipt"
    },
    {
      "id": "08-reports-overview",
      "number": 8,
      "trackId": "home",
      "sourceVideo": "05 Home Page Part Three.mp4",
      "title": "التقارير ومبيعات المندوبين",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "تقرير المبيعات حسب مندوب المبيعات يعرض صافي مبيعات كل بائع بدقة.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-reports",
          "label": "اضغط تقارير",
          "narration": "واحد، اضغط تقارير.",
          "hint": "اضغط تقارير"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "report-sales-by-salesperson",
          "label": "افتح المبيعات حسب المندوب",
          "narration": "اتنين، افتح المبيعات حسب مندوب المبيعات.",
          "hint": "اضغط المبيعات حسب مندوب المبيعات"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "report-modal-close",
          "label": "أغلق التقرير",
          "narration": "تلاتة، أغلق التقرير.",
          "hint": "اضغط إغلاق"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "report-top-10",
          "label": "افتح أهم 10 منتجات",
          "narration": "أربعة، افتح تقرير أهم 10 منتجات.",
          "hint": "اضغط أهم 10 منتجات"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "report-modal-close",
          "label": "أغلق التقرير",
          "narration": "خمسة، أغلق التقرير.",
          "hint": "اضغط إغلاق"
        }
      ],
      "icon": "bar-chart"
    },
    {
      "id": "09-invoice-add-product-salesman",
      "number": 9,
      "trackId": "sales",
      "sourceVideo": "06 Sales Movement Part One.mp4",
      "title": "إنشاء فاتورة وإضافة منتج ومندوب",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "اختر اسمك في شاشة المندوبين لتُسجّل الفاتورة باسمك.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true,
        "cart": []
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "nav-hamburger",
          "label": "افتح القائمة الجانبية",
          "narration": "واحد، افتح القائمة من أعلى اليمين.",
          "hint": "اضغط ☰"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "nav-sales-transaction",
          "label": "اختر الحركة",
          "narration": "اتنين، اختر الحركة.",
          "hint": "اضغط الحركة"
        },
        {
          "id": "s3",
          "action": "type",
          "target": "topbar-search-input",
          "value": "1006",
          "label": "ابحث عن المنتج",
          "narration": "تلاتة، اكتب اسم أو كود المنتج في البحث.",
          "hint": "اكتب أي كود أو اسم منتج في البحث"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "search-dropdown-products",
          "label": "اختر المنتجات",
          "narration": "أربعة، اختر المنتجات.",
          "hint": "اضغط المنتجات"
        },
        {
          "id": "s5",
          "action": "select_row",
          "target": "product-row-10111010111300-1006",
          "label": "اختر الصنف",
          "narration": "خمسة، اختر الصنف المطلوب.",
          "hint": "اضغط على لينك أسود 150 مل"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "search-add-to-sale-btn",
          "label": "اضغط إضافة إلى البيع",
          "narration": "ستة، اضغط إضافة إلى البيع.",
          "hint": "اضغط إضافة إلى البيع"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "salesman-3535",
          "label": "اختر اسم المندوب",
          "narration": "سبعة، اختر اسمك من قائمة المندوبين.",
          "hint": "اضغط اسم المندوب"
        },
        {
          "id": "s8",
          "action": "click",
          "target": "salesman-go-tx",
          "label": "اضغط الانتقال إلى الحركة",
          "narration": "تمانية، اضغط الانتقال إلى الحركة.",
          "hint": "اضغط الانتقال إلى الحركة"
        },
        {
          "id": "s9",
          "action": "click",
          "target": "sales-tile-set-qty",
          "label": "اضغط تعيين الكمية",
          "narration": "تسعة، لتعديل الكمية اضغط تعيين الكمية.",
          "hint": "اضغط تعيين الكمية"
        },
        {
          "id": "s10",
          "action": "numpad",
          "target": "qty-numpad",
          "value": "2",
          "label": "اكتب الكمية واضغط إدخال",
          "narration": "عشرة، اكتب الكمية الجديدة واضغط إدخال.",
          "hint": "اكتب أي كمية ثم ↵"
        }
      ],
      "icon": "shopping-bag"
    },
    {
      "id": "10-customer-search-create",
      "number": 10,
      "trackId": "sales",
      "sourceVideo": "06 Sales Movement Part One.mp4",
      "title": "البحث عن عميل وإنشاء عميل جديد",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "ابحث في جميع المتاجر قبل إنشاء عميل جديد، وغيّر النوع إلى «الشخص».",
      "initialScreen": "sales",
      "initialState": {
        "shiftOpen": true,
        "cart": [
          {
            "sku": "10111010111300-1006",
            "name": "لينك أسود رجالي 150 مل",
            "qty": 1,
            "origPrice": 248,
            "price": 124,
            "voided": false
          }
        ],
        "customer": null
      },
      "steps": [
        {
          "id": "s1",
          "action": "type",
          "target": "topbar-search-input",
          "value": "0559895536",
          "label": "اكتب رقم الجوال في البحث",
          "narration": "واحد، اكتب رقم جوال العميل في البحث.",
          "hint": "اكتب أي رقم جوال في البحث"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "search-dropdown-customers",
          "label": "اختر العملاء",
          "narration": "اتنين، اختر العملاء.",
          "hint": "اضغط العملاء"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "cust-advanced-search-btn",
          "label": "اضغط بحث متقدم",
          "narration": "تلاتة، اضغط بحث متقدم.",
          "hint": "اضغط بحث متقدم"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "cust-scope-all-stores",
          "label": "اختر جميع المتاجر",
          "narration": "أربعة، اختر بحث عن جميع المتاجر.",
          "hint": "اضغط بحث عن جميع المتاجر"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "cust-advanced-apply",
          "label": "اضغط تطبيق",
          "narration": "خمسة، اضغط تطبيق.",
          "hint": "اضغط تطبيق"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "cust-create-new-btn",
          "label": "اضغط إنشاء عميل جديد",
          "narration": "ستة، اضغط إنشاء عميل جديد.",
          "hint": "اضغط إنشاء عميل جديد"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "cust-type-person",
          "label": "غيّر النوع إلى الشخص",
          "narration": "سبعة، غيّر نوع العميل إلى الشخص.",
          "hint": "اضغط الشخص"
        },
        {
          "id": "s8",
          "action": "type",
          "target": "cust-first-name",
          "value": "أحمد",
          "label": "اكتب اسم العميل",
          "narration": "تمانية، اكتب اسم العميل.",
          "hint": "اكتب أي اسم في الاسم الأول"
        },
        {
          "id": "s9",
          "action": "click",
          "target": "cust-save-add-btn",
          "label": "اضغط حفظ وإضافة",
          "narration": "تسعة، اضغط حفظ وإضافة.",
          "hint": "اضغط حفظ وإضافة"
        }
      ],
      "icon": "user-plus"
    },
    {
      "id": "11-void-item-coupon-offers",
      "number": 11,
      "trackId": "sales",
      "sourceVideo": "07 & 08 Sales Movement Part Two & Three.mp4",
      "title": "إلغاء صنف + كوبون + إظهار العروض",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "الضغط الثاني على إلغاء الصنف يعيده للفاتورة، والسهم يظهر الخصم المطبق.",
      "initialScreen": "sales",
      "initialState": {
        "shiftOpen": true,
        "cart": [
          {
            "sku": "10111010111300-1006",
            "name": "لينك أسود رجالي 150 مل",
            "qty": 1,
            "origPrice": 248,
            "price": 124,
            "voided": false
          }
        ],
        "customer": {
          "id": "CU0105388225",
          "name": "أحمد",
          "phone": "0559895536"
        }
      },
      "steps": [
        {
          "id": "s1",
          "action": "select_row",
          "target": "cart-row-0",
          "label": "حدد الصنف",
          "narration": "واحد، حدد الصنف من الجدول.",
          "hint": "اضغط سطر الصنف"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "sales-tile-void-line",
          "label": "اضغط إلغاء الصنف",
          "narration": "اتنين، اضغط إلغاء الصنف لشطبه.",
          "hint": "اضغط إلغاء الصنف"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "sales-tile-void-line",
          "label": "اضغط ثانية لاسترجاعه",
          "narration": "تلاتة، اضغط إلغاء الصنف تاني لاسترجاعه.",
          "hint": "اضغط إلغاء الصنف ثانية"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "sales-tile-coupon",
          "label": "اضغط إضافة كوبون",
          "narration": "أربعة، اضغط إضافة كوبون.",
          "hint": "اضغط إضافة كوبون"
        },
        {
          "id": "s5",
          "action": "numpad",
          "target": "coupon-numpad",
          "value": "5020",
          "label": "اكتب رمز الكوبون واضغط إدخال",
          "narration": "خمسة، اكتب رمز الكوبون واضغط إدخال.",
          "hint": "اكتب أي رقم كوبون ثم ↵"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "cart-expand-0",
          "label": "اضغط سهم تفاصيل الخصم",
          "narration": "ستة، اضغط السهم بجانب الصنف لعرض الخصم.",
          "hint": "اضغط السهم بجانب الصنف"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "sales-tile-show-offers",
          "label": "اضغط إظهار العروض",
          "narration": "سبعة، اضغط إظهار العروض.",
          "hint": "اضغط إظهار العروض"
        }
      ],
      "icon": "percent"
    },
    {
      "id": "12-cash-split-void-payment",
      "number": 12,
      "trackId": "sales",
      "sourceVideo": "07 Sales Movement Part Two.mp4",
      "title": "الدفع النقدي والمختلط وإلغاء السداد",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "يُسمح بإلغاء طريقة السداد فقط لـ (نقدي، شبكة يدوي، مكافآتي) قبل إغلاق الفاتورة.",
      "initialScreen": "sales",
      "initialState": {
        "shiftOpen": true,
        "cart": [
          {
            "sku": "10111010111300-1006",
            "name": "لينك أسود رجالي 150 مل",
            "qty": 1,
            "origPrice": 248,
            "price": 124,
            "voided": false
          }
        ],
        "customer": {
          "id": "CU0105388225",
          "name": "أحمد",
          "phone": "0559895536"
        },
        "payments": []
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "sales-tile-cash",
          "label": "اضغط نقدي",
          "narration": "واحد، اضغط نقدي.",
          "hint": "اضغط نقدي"
        },
        {
          "id": "s2",
          "action": "numpad",
          "target": "cash-numpad",
          "value": "100",
          "label": "اكتب المبلغ الجزئي واضغط إدخال",
          "narration": "اتنين، اكتب المبلغ الجزئي واضغط إدخال.",
          "hint": "اكتب مبلغاً أقل من 124 ثم ↵"
        },
        {
          "id": "s3",
          "action": "select_row",
          "target": "payment-row-0",
          "label": "حدد سطر الدفعة",
          "narration": "تلاتة، حدد سطر الدفعة لإلغائها.",
          "hint": "اضغط سطر دفعة نقدي"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "sales-tile-void-payment",
          "label": "اضغط إلغاء طريقة السداد",
          "narration": "أربعة، اضغط إلغاء طريقة السداد.",
          "hint": "اضغط إلغاء طريقة السداد"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "sales-tile-cash",
          "label": "اضغط نقدي للسداد الكامل",
          "narration": "خمسة، اضغط نقدي لسداد كامل الفاتورة.",
          "hint": "اضغط نقدي"
        },
        {
          "id": "s6",
          "action": "numpad",
          "target": "cash-numpad",
          "value": "124",
          "label": "أكد المبلغ واضغط إدخال",
          "narration": "ستة، أكد المبلغ المستحق واضغط إدخال.",
          "hint": "اضغط ↵ لتأكيد السداد"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "loyalty-mokafaati",
          "label": "اختر Mokafaati",
          "narration": "سبعة، اختر Mokafaati لطباعة الفاتورة.",
          "hint": "اضغط Mokafaati"
        }
      ],
      "icon": "banknote"
    },
    {
      "id": "13-loyalty-qitaf-payment",
      "number": 13,
      "trackId": "sales",
      "sourceVideo": "08 Sales Movement Part Three.mp4",
      "title": "السداد بنقاط الولاء (قطاف)",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "نفس الخطوات لقطاف والراجحي ومكافآتي، ويمكن دمجها مع النقدي والشبكة.",
      "initialScreen": "sales",
      "initialState": {
        "shiftOpen": true,
        "cart": [
          {
            "sku": "10111010111300-1006",
            "name": "لينك أسود رجالي 150 مل",
            "qty": 1,
            "origPrice": 248,
            "price": 124,
            "voided": false
          }
        ],
        "customer": {
          "id": "CU0105388225",
          "name": "أحمد",
          "phone": "0559895536"
        },
        "payments": []
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "sales-tile-qitaf",
          "label": "اضغط قطاف",
          "narration": "واحد، اضغط قطاف.",
          "hint": "اضغط قطاف"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "qitaf-redeem-btn",
          "label": "اضغط سداد مكافأة قطاف",
          "narration": "اتنين، اضغط سداد مكافأة قطاف.",
          "hint": "اضغط سداد مكافأة قطاف"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "qitaf-customer-phone",
          "label": "اضغط Customer phone",
          "narration": "تلاتة، اضغط Customer phone.",
          "hint": "اضغط Customer phone"
        },
        {
          "id": "s4",
          "action": "numpad",
          "target": "qitaf-otp-numpad",
          "value": "3678",
          "label": "اكتب رمز OTP واضغط إدخال",
          "narration": "أربعة، اكتب كود الـ OTP واضغط إدخال.",
          "hint": "اكتب أي كود OTP ثم ↵"
        },
        {
          "id": "s5",
          "action": "numpad",
          "target": "qitaf-amount-numpad",
          "value": "10",
          "label": "اكتب مبلغ الخصم واضغط إدخال",
          "narration": "خمسة، اكتب مبلغ الخصم واضغط إدخال.",
          "hint": "اكتب أي مبلغ ثم ↵"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "qitaf-pay-confirm",
          "label": "اضغط Pay with Qitaf",
          "narration": "ستة، اضغط Pay with Qitaf للتأكيد.",
          "hint": "اضغط Pay with Qitaf"
        }
      ],
      "icon": "award"
    },
    {
      "id": "14-tamara-suspend-recall-void",
      "number": 14,
      "trackId": "sales",
      "sourceVideo": "08 Sales Movement Part Three.mp4",
      "title": "تمارا وتعليق واستدعاء وإلغاء الفاتورة",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "تمارا وتابي ومدفوع طريقة دفع وحيدة. علّق الفاتورة إذا تأخر العميل.",
      "initialScreen": "sales",
      "initialState": {
        "shiftOpen": true,
        "cart": [
          {
            "sku": "10111010111300-1006",
            "name": "لينك أسود رجالي 150 مل",
            "qty": 1,
            "origPrice": 248,
            "price": 124,
            "voided": false
          }
        ],
        "customer": {
          "id": "CU0105388225",
          "name": "أحمد",
          "phone": "0559895536"
        },
        "tamaraCustomerReady": false
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "sales-tile-tamara",
          "label": "اضغط تمارا",
          "narration": "واحد، اضغط تمارا.",
          "hint": "اضغط تمارا"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "tamara-installment-btn",
          "label": "اضغط تقسيط تمارا",
          "narration": "اتنين، اضغط تقسيط تمارا.",
          "hint": "اضغط تقسيط تمارا"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "tamara-customer-phone",
          "label": "اضغط Customer phone",
          "narration": "تلاتة، اضغط Customer phone لإرسال الرابط.",
          "hint": "اضغط Customer phone"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "tamara-pay-btn",
          "label": "اضغط Pay with Tamara",
          "narration": "أربعة، اضغط Pay with Tamara.",
          "hint": "اضغط Pay with Tamara"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "tamara-error-ok",
          "label": "اضغط OK",
          "narration": "خمسة، العميل لم ينتهِ بعد؛ اضغط OK.",
          "hint": "اضغط OK"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "sales-tile-suspend",
          "label": "اضغط تعليق فاتورة",
          "narration": "ستة، اضغط تعليق فاتورة لخدمة عميل آخر.",
          "hint": "اضغط تعليق فاتورة"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "sales-tile-recall",
          "label": "اضغط استدعاء فاتورة",
          "narration": "سبعة، لاسترجاعها اضغط استدعاء فاتورة.",
          "hint": "اضغط استدعاء فاتورة"
        },
        {
          "id": "s8",
          "action": "select_row",
          "target": "suspended-row-0",
          "label": "حدد الفاتورة المعلقة",
          "narration": "تمانية، حدد الفاتورة المعلقة.",
          "hint": "اضغط صف الفاتورة"
        },
        {
          "id": "s9",
          "action": "click",
          "target": "recall-restore-btn",
          "label": "اضغط استرداد",
          "narration": "تسعة، اضغط استرداد.",
          "hint": "اضغط استرداد"
        },
        {
          "id": "s10",
          "action": "click",
          "target": "sales-tile-void-tx",
          "label": "اضغط إلغاء فاتورة",
          "narration": "عشرة، لإلغاء الفاتورة اضغط إلغاء فاتورة.",
          "hint": "اضغط إلغاء فاتورة"
        },
        {
          "id": "s11",
          "action": "click",
          "target": "void-tx-yes",
          "label": "اضغط نعم",
          "narration": "حداشر، اضغط نعم لتأكيد الإلغاء.",
          "hint": "اضغط نعم"
        }
      ],
      "icon": "credit-card"
    },
    {
      "id": "15-return-movement",
      "number": 15,
      "trackId": "returns",
      "sourceVideo": "09 Return movement.mp4",
      "title": "إرجاع فاتورة (المرتجع)",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "عروض الربط تُرجع كاملة، والخصم الفردي يسمح بمرتجع جزئي. مرتجع الشبكة يُرد نقدياً.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-journal",
          "label": "افتح الفواتير والحركات",
          "narration": "واحد، افتح الفواتير والحركات.",
          "hint": "اضغط الفواتير والحركات"
        },
        {
          "id": "s2",
          "action": "select_row",
          "target": "journal-row-DOS0101-1-0001028",
          "label": "اختر الفاتورة",
          "narration": "اتنين، اختر الفاتورة المراد إرجاعها.",
          "hint": "اضغط صف الفاتورة 1028"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "journal-return-btn",
          "label": "اضغط إرجاع",
          "narration": "تلاتة، اضغط إرجاع.",
          "hint": "اضغط إرجاع"
        },
        {
          "id": "s4",
          "action": "select_row",
          "target": "return-item-1",
          "label": "حدد الصنف المرتجع",
          "narration": "أربعة، حدد الصنف المرتجع.",
          "hint": "اضغط لينك أسود 200 مل"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "return-confirm-items-btn",
          "label": "اضغط إرجاع",
          "narration": "خمسة، اضغط إرجاع.",
          "hint": "اضغط إرجاع أسفل الشاشة"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "sales-amount-due-btn",
          "label": "اضغط المبلغ السالب",
          "narration": "ستة، اضغط على المبلغ المستحق بالسالب.",
          "hint": "اضغط المبلغ الأزرق السالب"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "refund-cash-option",
          "label": "اختر نقدي",
          "narration": "سبعة، اختر الاسترداد نقدي.",
          "hint": "اضغط نقدي"
        },
        {
          "id": "s8",
          "action": "click",
          "target": "refund-confirm-enter",
          "label": "اضغط تأكيد الاسترداد",
          "narration": "تمانية، اضغط تأكيد الاسترداد لطباعة الإيصال.",
          "hint": "اضغط تأكيد الاسترداد"
        }
      ],
      "icon": "rotate-ccw"
    },
    {
      "id": "16-fo-login-favorites",
      "number": 16,
      "trackId": "advanced",
      "icon": "star",
      "sourceVideo": "Part 2 - 01. Introduction – Deposits Screen.mp4",
      "title": "الدخول لشاشة الإدارة والمفضلة",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "إيميل المعارض أقل من 1000 يحتوي على شرطة (dtsps1-500@deraah.com.sa) ومن 1000 فأكثر بدون شرطة، وكلمة المرور الموحدة Der@2040.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-admin-links",
          "label": "اضغط روابط مهام من الإدارة",
          "narration": "واحد اضغط روابط مهام من الإدارة.",
          "hint": "اضغط روابط مهام من الإدارة"
        },
        {
          "id": "s2",
          "action": "type",
          "target": "fo-login-email",
          "value": "dtsps1-500@deraah.com.sa",
          "label": "اكتب إيميل المعرض",
          "narration": "اتنين اكتب إيميل المعرض واضغط Next.",
          "hint": "اكتب إيميل المعرض"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "fo-login-next",
          "label": "اضغط Next",
          "narration": "تلاتة اضغط Next.",
          "hint": "اضغط Next"
        },
        {
          "id": "s4",
          "action": "type",
          "target": "fo-login-pass",
          "value": "Der@2040",
          "label": "اكتب كلمة المرور",
          "narration": "أربعة اكتب كلمة المرور الموحدة.",
          "hint": "اكتب كلمة المرور"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "fo-login-submit",
          "label": "اضغط Sign in",
          "narration": "خمسة اضغط Sign in.",
          "hint": "اضغط Sign in"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "fo-star-deposits",
          "label": "أضف الإيداعات للمفضلة",
          "narration": "ستة اضغط النجمة بجانب شاشة الإيداع البنكي لإضافتها للمفضلة.",
          "hint": "اضغط نجمة شاشة الإيداع البنكي"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "fo-star-onhand",
          "label": "أضف الأرصدة للمفضلة",
          "narration": "سبعة أضف شاشة الأرصدة Deraah Onhand List للمفضلة.",
          "hint": "اضغط نجمة Deraah Onhand List"
        },
        {
          "id": "s8",
          "action": "click",
          "target": "fo-star-testers",
          "label": "أضف التساتر للمفضلة",
          "narration": "تمانية أضف شاشة التساتر للمفضلة لتصل لكل شاشاتك بضغطة واحدة.",
          "hint": "اضغط نجمة شاشة التساتر"
        }
      ]
    },
    {
      "id": "17-fo-balances-excel",
      "number": 17,
      "trackId": "advanced",
      "icon": "table",
      "sourceVideo": "Part 2 - 02- Balances Screen.mp4",
      "title": "شاشة الأرصدة وتصدير إكسل",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "عمود (الفعلي النهائي) هو رصيدك الحقيقي بعد خصم المبيعات غير المرحلة. فرز U Price يكشف الأصناف التي تغيّر سعرها.",
      "initialScreen": "fo_home",
      "initialState": {},
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "fo-fav-onhand",
          "label": "افتح Deraah Onhand List",
          "narration": "واحد من المفضلة افتح شاشة الأرصدة Deraah Onhand List.",
          "hint": "اضغط Deraah Onhand List"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "onhand-col-name",
          "label": "اضغط عمود الاسم للفلترة",
          "narration": "اتنين لفحص التساتر اضغط على عنوان عمود الاسم.",
          "hint": "اضغط عنوان عمود الاسم"
        },
        {
          "id": "s3",
          "action": "type",
          "target": "onhand-filter-input",
          "value": "تيستر",
          "label": "اكتب كلمة تيستر",
          "narration": "تلاتة اكتب كلمة تيستر في خانة البحث.",
          "hint": "اكتب تيستر"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "onhand-filter-apply",
          "label": "اضغط تطبيق",
          "narration": "أربعة اضغط تطبيق لتظهر أرصدة التساتر فقط.",
          "hint": "اضغط تطبيق"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "onhand-col-uprice",
          "label": "افرز عمود U Price",
          "narration": "خمسة لمعرفة الأصناف المتغير سعرها اضغط عمود U Price للفرز.",
          "hint": "اضغط عمود U Price"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "onhand-excel-btn",
          "label": "اضغط أيقونة تصدير إكسل",
          "narration": "ستة لتنزيل الأرصدة إكسل اضغط أيقونة Office بالأعلى.",
          "hint": "اضغط أيقونة إكسل"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "onhand-excel-download",
          "label": "اضغط تنزيل",
          "narration": "سبعة اضغط تنزيل لحفظ ملف الأرصدة على جهازك.",
          "hint": "اضغط تنزيل"
        }
      ]
    },
    {
      "id": "18-transfers-create-ship",
      "number": 18,
      "trackId": "advanced",
      "icon": "truck",
      "sourceVideo": "Part 2 - 03. Transfers Screen – Part One.mp4",
      "title": "إنشاء وشحن طلب تحويل",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "يمر التحويل بثلاث حالات: مسودة (Draft) بعد الحفظ، ثم تم الإنشاء (Created) بعد التنفيذ، ثم تم الشحن (Shipped) بعد شحن الكل.",
      "initialScreen": "home",
      "initialState": {
        "shiftOpen": true
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "tile-transfers",
          "label": "افتح التحويلات الصادرة والواردة",
          "narration": "واحد اضغط التحويلات الصادرة والواردة.",
          "hint": "اضغط التحويلات الصادرة والواردة"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "tr-new-btn",
          "label": "اضغط جديد ثم تحويل للخارج",
          "narration": "اتنين اضغط جديد لإنشاء تحويل للخارج.",
          "hint": "اضغط جديد أسفل الشاشة"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "tr-pick-store",
          "label": "اختر المعرض المحول إليه",
          "narration": "تلاتة اختر المعرض المحول إليه من اختيار موقع.",
          "hint": "اضغط اختيار موقع"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "tr-mode-standard",
          "label": "اختر وضع التسليم Standard",
          "narration": "أربعة اختر وضع التسليم Standard.",
          "hint": "اضغط Standard"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "tr-create-confirm",
          "label": "اضغط إنشاء",
          "narration": "خمسة اضغط إنشاء لفتح سطور طلب التحويل.",
          "hint": "اضغط إنشاء"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "tr-add-item-btn",
          "label": "أضف الصنف والكمية",
          "narration": "ستة أضف الصنف المطلوب تحويله مع الكمية.",
          "hint": "اضغط إضافة منتج للتحويل"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "tr-save-btn",
          "label": "اضغط حفظ ثم تنفيذ",
          "narration": "سبعة اضغط حفظ ثم تنفيذ ليتحول الطلب من مسودة إلى تم الإنشاء.",
          "hint": "اضغط حفظ وتنفيذ"
        },
        {
          "id": "s8",
          "action": "click",
          "target": "tr-ship-all-btn",
          "label": "اضغط شحن الكل",
          "narration": "تمانية اضغط شحن الكل ثم تنفيذ ليصبح التحويل مشحوناً بالكامل.",
          "hint": "اضغط شحن الكل وتنفيذ"
        }
      ]
    },
    {
      "id": "19-transfers-print-receipt",
      "number": 19,
      "trackId": "advanced",
      "icon": "file-check",
      "sourceVideo": "Part 2 - 04. Transfers Screen – Part Two.mp4",
      "title": "طباعة إيصال طلب التحويل",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "لطباعة إيصال تحويل صادر اختر (التحويل من المعرض)، ولتحويل وارد اختر (التحويل إلى المعرض).",
      "initialScreen": "fo_home",
      "initialState": {},
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "fo-fav-deposits",
          "label": "افتح شاشة الإيداع البنكي",
          "narration": "واحد من المفضلة افتح شاشة الإيداع البنكي الجديدة.",
          "hint": "اضغط شاشة الإيداع البنكي الجديدة"
        },
        {
          "id": "s2",
          "action": "select_row",
          "target": "fo-dep-row-current",
          "label": "حدد يومية الشهر الحالي",
          "narration": "اتنين حدد يومية الشهر الحالي.",
          "hint": "اضغط صف يومية الشهر الحالي"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "fo-btn-transfer-from",
          "label": "اضغط التحويل من المعرض",
          "narration": "تلاتة من الشريط العلوي اضغط التحويل من المعرض.",
          "hint": "اضغط التحويل من المعرض"
        },
        {
          "id": "s4",
          "action": "select_row",
          "target": "fo-tr-row-1271487",
          "label": "حدد رقم طلب التحويل",
          "narration": "أربعة حدد رقم طلب التحويل المطلوب طباعته.",
          "hint": "اضغط صف طلب التحويل"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "fo-btn-print-transfer",
          "label": "اضغط طباعة طلب التحويل",
          "narration": "خمسة اضغط طباعة طلب التحويل ليطبع الإيصال فوراً.",
          "hint": "اضغط طباعة طلب التحويل"
        }
      ]
    },
    {
      "id": "20-fo-sales-tamara-reports",
      "number": 20,
      "trackId": "advanced",
      "icon": "trending-up",
      "sourceVideo": "Part 2 - 05. Sales Reports.mp4",
      "title": "تقارير المبيعات وحركات تمارا",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "في حركات تمارا إذا ظهرت حالة الإدخال وحالة التحقق (بلا) يجب إرسال رقم الحركة والإيصال للدعم الفني.",
      "initialScreen": "fo_deposits",
      "initialState": {},
      "steps": [
        {
          "id": "s1",
          "action": "select_row",
          "target": "fo-dep-row-current",
          "label": "حدد يومية الشهر الحالي",
          "narration": "واحد حدد يومية الشهر الحالي.",
          "hint": "اضغط صف الشهر الحالي"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "fo-btn-sales-daily",
          "label": "افتح مبيعات البائعين بالأيام",
          "narration": "اتنين اضغط مبيعات البائعين بالأيام لمتابعة مبيعات كل يوم.",
          "hint": "اضغط مبيعات البائعين بالأيام"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "fo-submodal-close",
          "label": "ارجع لليومية",
          "narration": "تلاتة أغلق التقرير للرجوع.",
          "hint": "اضغط رجوع"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "fo-btn-sales-store",
          "label": "افتح مبيعات البائعين بالمعرض",
          "narration": "أربعة اضغط مبيعات البائعين بالمعرض لمعرفة إجمالي الشهر لكل بائع.",
          "hint": "اضغط مبيعات البائعين بالمعرض"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "fo-submodal-close",
          "label": "ارجع لليومية",
          "narration": "خمسة أغلق التقرير.",
          "hint": "اضغط رجوع"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "fo-btn-tamara-tx",
          "label": "افتح حركات تمارا",
          "narration": "ستة اضغط حركات تمارا لمراجعة حالة الإدخال والتحقق من الصحة.",
          "hint": "اضغط حركات تمارا"
        }
      ]
    },
    {
      "id": "21-fo-bank-deposit",
      "number": 21,
      "trackId": "advanced",
      "icon": "landmark",
      "sourceVideo": "Part 2 - 06. Deposits Screen – Part One.mp4",
      "title": "إضافة إيداع بنكي جديد",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "في بداية كل شهر ننسخ رقم الشبكة الأساسية ونفتح يومية جديدة. وتأكد أن مبلغ الإيداع لا يتجاوز باقي المبالغ غير المودعة.",
      "initialScreen": "fo_deposits",
      "initialState": {},
      "steps": [
        {
          "id": "s1",
          "action": "select_row",
          "target": "fo-dep-row-current",
          "label": "حدد يومية الشهر الحالي",
          "narration": "واحد حدد يومية الشهر الحالي.",
          "hint": "اضغط صف يومية الشهر الحالي"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "fo-dep-edit-btn",
          "label": "اضغط تحرير",
          "narration": "اتنين اضغط تحرير لفتح تفاصيل اليومية.",
          "hint": "اضغط تحرير"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "fo-line-new-btn",
          "label": "اضغط جديد لإضافة سطر",
          "narration": "تلاتة تحت سطور دفتر اليومية اضغط جديد.",
          "hint": "اضغط + جديد"
        },
        {
          "id": "s4",
          "action": "type",
          "target": "fo-line-empid",
          "value": "43213",
          "label": "اكتب رقم المودع",
          "narration": "أربعة اكتب الرقم الوظيفي للمودع.",
          "hint": "اكتب رقم المودع"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "fo-line-type-bank",
          "label": "اختر الحساب البنك",
          "narration": "خمسة اختر نوع الحركة الحساب البنك ثم حساب مصرف الراجحي.",
          "hint": "اضغط الحساب البنك (الراجحي)"
        },
        {
          "id": "s6",
          "action": "type",
          "target": "fo-line-amount",
          "value": "200",
          "label": "اكتب مبلغ الإيداع النقدي",
          "narration": "ستة اكتب مبلغ الإيداع النقدي.",
          "hint": "اكتب مبلغ الإيداع"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "fo-line-approve-btn",
          "label": "اضغط اعتماد سطر",
          "narration": "سبعة اضغط اعتماد سطر لتتغير الحالة إلى تم إرساله.",
          "hint": "اضغط اعتماد سطر"
        }
      ]
    },
    {
      "id": "22-fo-deposit-extra-settlement",
      "number": 22,
      "trackId": "advanced",
      "icon": "scale",
      "sourceVideo": "Part 2 - 07. Deposits Screen – Part Two.mp4",
      "title": "الإيداع الإضافي وشبكات تحت التسوية",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "زيادة الدرج (فاتورة نقدية سُجلت شبكة) تُكتب في (مبلغ مودع إضافي). وعجز الدرج (فاتورة شبكة سُجلت نقدي) يُسجّل في (شبكات تحت التسوية) بتاريخ يوم الخطأ.",
      "initialScreen": "fo_deposit_edit",
      "initialState": {
        "remainingUndeposited": 134
      },
      "steps": [
        {
          "id": "s1",
          "action": "click",
          "target": "fo-line-new-btn",
          "label": "اضغط جديد لحالة الزيادة",
          "narration": "واحد في حالة وجود مبلغ زيادة بالدرج اضغط جديد.",
          "hint": "اضغط + جديد"
        },
        {
          "id": "s2",
          "action": "type",
          "target": "fo-line-amount",
          "value": "134",
          "label": "اكتب مبلغ الإيداع المطلوب",
          "narration": "اتنين اكتب المطلوب في خانة مبلغ الإيداع النقدي.",
          "hint": "اكتب المبلغ النقدي"
        },
        {
          "id": "s3",
          "action": "type",
          "target": "fo-line-extra",
          "value": "200",
          "label": "اكتب المبلغ في مودع إضافي",
          "narration": "تلاتة اكتب مبلغ الزيادة في خانة مبلغ مودع إضافي.",
          "hint": "اكتب المبلغ الإضافي"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "fo-line-approve-btn",
          "label": "اضغط اعتماد سطر",
          "narration": "أربعة اضغط اعتماد سطر.",
          "hint": "اضغط اعتماد سطر"
        },
        {
          "id": "s5",
          "action": "click",
          "target": "fo-line-new-btn",
          "label": "اضغط جديد لحالة شبكات تحت التسوية",
          "narration": "خمسة أما لو فاتورة شبكة اتسجلت نقدي بالخطأ نضغط جديد.",
          "hint": "اضغط + جديد"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "fo-line-type-settlement",
          "label": "غيّر النوع إلى شبكات تحت التسوية",
          "narration": "ستة غيّر نوع حركة الإيداع إلى شبكات تحت التسوية.",
          "hint": "اختر شبكات تحت التسوية"
        },
        {
          "id": "s7",
          "action": "type",
          "target": "fo-line-amount",
          "value": "100",
          "label": "اكتب مبلغ الخطأ",
          "narration": "سبعة اكتب مبلغ الخطأ في خانة الإيداع النقدي.",
          "hint": "اكتب المبلغ"
        },
        {
          "id": "s8",
          "action": "click",
          "target": "fo-line-approve-btn",
          "label": "اضغط اعتماد سطر",
          "narration": "تمانية اضغط اعتماد سطر فيصبح باقي المبالغ غير المودعة صفراً.",
          "hint": "اضغط اعتماد سطر"
        }
      ]
    },
    {
      "id": "23-fo-testers-screen",
      "number": 23,
      "trackId": "advanced",
      "icon": "flask",
      "sourceVideo": "Part 2 - 08 & 09. Testers Screen.mp4",
      "title": "شاشة طلب التساتر واعتمادها",
      "subtitle": "",
      "durationEst": "",
      "policyNote": "تُفتح يومية التساتر من يوم 10 حتى 15 شهرياً. لا تطلب تيستر لرصيد 0 أو 1، ولا تفتح أي تيستر قبل التأكد يوم 25 أن Posted Qty = 1 والحالة (تمت المعالجة).",
      "initialScreen": "fo_testers",
      "initialState": {},
      "steps": [
        {
          "id": "s1",
          "action": "select_row",
          "target": "fo-tester-row-current",
          "label": "حدد يومية التساتر للشهر الحالي",
          "narration": "واحد في شاشة التساتر حدد يومية الشهر الحالي.",
          "hint": "اضغط صف يومية الشهر الحالي"
        },
        {
          "id": "s2",
          "action": "click",
          "target": "fo-tester-edit-btn",
          "label": "اضغط تحرير",
          "narration": "اتنين اضغط تحرير.",
          "hint": "اضغط تحرير"
        },
        {
          "id": "s3",
          "action": "click",
          "target": "fo-tester-new-line",
          "label": "اضغط جديد لإضافة تيستر",
          "narration": "تلاتة تحت سطور اليومية اضغط جديد.",
          "hint": "اضغط + جديد"
        },
        {
          "id": "s4",
          "action": "click",
          "target": "fo-tester-pick-barcode",
          "label": "اختر الصنف من الكود الشريطي",
          "narration": "أربعة اختر الصنف من الكود الشريطي وتأكد أن رصيد المعرض كافٍ.",
          "hint": "اضغط الكود الشريطي لاختيار الصنف"
        },
        {
          "id": "s5",
          "action": "type",
          "target": "fo-tester-req-qty",
          "value": "1",
          "label": "اكتب الكمية المطلوبة 1",
          "narration": "خمسة اكتب الكمية المطلوبة واحد واضغط حفظ.",
          "hint": "اكتب 1 في الكمية المطلوبة"
        },
        {
          "id": "s6",
          "action": "click",
          "target": "fo-tester-select-all",
          "label": "حدد جميع الطلبات",
          "narration": "ستة بعد إضافة كل التساتر حدد الكل من علامة الصح.",
          "hint": "اضغط مربع تحديد الكل"
        },
        {
          "id": "s7",
          "action": "click",
          "target": "fo-tester-approve-btn",
          "label": "اضغط اعتماد سطر",
          "narration": "سبعة اضغط اعتماد سطر لتصبح كل الحالات تم إرساله.",
          "hint": "اضغط اعتماد سطر"
        },
        {
          "id": "s8",
          "action": "click",
          "target": "fo-tester-check-workflow",
          "label": "افحص حالة Workflow status",
          "narration": "تمانية للتأكد من عدم وجود سطور غير مرسلة افحص فلتر حالة الطلب بـ ليس تم إرساله.",
          "hint": "اضغط فحص Workflow status"
        }
      ]
    }
  ]
};
