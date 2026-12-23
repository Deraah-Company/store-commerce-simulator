(() => {
  const CURRICULUM = window.DERAAH_CURRICULUM;
  const STORE = CURRICULUM.storeInfo;

  const ICONS = {
    'log-in': '🔐', 'power': '⏻', 'file-text': '📄', 'printer': '🖨️',
    'tag': '🏷️', 'box': '📦', 'receipt': '🧾', 'bar-chart': '📊',
    'shopping-bag': '🛍️', 'user-plus': '👤', 'percent': '％', 'banknote': '💵',
    'award': '⭐', 'credit-card': '💳', 'rotate-ccw': '↩️',
    'star': '★', 'table': '📑', 'truck': '🚚', 'file-check': '🖨️',
    'trending-up': '📈', 'landmark': '🏦', 'scale': '⚖️', 'flask': '🧪'
  };

  const PRODUCTS = [
    { sku: '10111010111200-1006', name: 'لينك أسود رجالي 200 مل', origPrice: 298.0, price: 149.0, stock: 0 },
    { sku: '10111010111300-1006', name: 'لينك أسود رجالي 150 مل', origPrice: 248.0, price: 124.0, stock: 18 },
    { sku: '10111010111100-1006', name: 'لينك أسود 100 مل', origPrice: 268.0, price: 164.0, stock: 9 },
    { sku: '10111010112200-1006', name: 'معمول معلم', origPrice: 138.0, price: 55.0, stock: 24 },
    { sku: '10411120211200-1006', name: 'عود عنبر Q&A PRO NO.06', origPrice: 86.0, price: 44.0, stock: 12 },
    { sku: '10411120210200-1006', name: 'أحمر خدود Q&A PRO NO.08', origPrice: 60.0, price: 30.0, stock: 15 },
    { sku: '10111170210200-1006', name: 'طقم لمار 5 قطع', origPrice: 560.0, price: 250.0, stock: 6 }
  ];

  const ONHAND_DATA = [
    { sku: '10111010111300-1006', name: 'عطر لينك أسود رجالي 150 مل', wh: 'DT02102', dept: 'العطور', uprice: 124.0, finalQty: 18, unposted: 1, avail: 19 },
    { sku: '10121010111100-1006', name: 'تيستر عطر لينك أسود 100 مل', wh: 'DT02102', dept: 'التساتر', uprice: 0.0, finalQty: 4, unposted: 0, avail: 4 },
    { sku: '10121010111300-1394', name: 'تيستر عطر ليبان نوار 150 مل', wh: 'DT02102', dept: 'التساتر', uprice: 0.0, finalQty: 6, unposted: 0, avail: 6 },
    { sku: '10111170210200-1006', name: 'طقم لمار 5 قطع', wh: 'DT02102', dept: 'الأطقم', uprice: 250.0, finalQty: 6, unposted: 0, avail: 6 }
  ];

  const JOURNAL_INVOICES = [
    {
      receipt: 'DOS0101-1-0001027', date: '08/02/2025 03:18 PM', register: 'DOSPS1-102', type: 'المبيعات', total: 447.0,
      customer: { id: 'CU0105388225', name: 'أحمد', phone: '0559895536' },
      items: [{ sku: '10111010111200-1006', name: 'لينك أسود رجالي 200 مل', qty: 3, origPrice: 298, price: 149 }],
      payments: [{ method: 'نقدي', currency: 'SAR', amount: 200.0 }, { method: 'شبكة', currency: 'SAR', amount: 247.0 }]
    },
    {
      receipt: 'DOS0101-1-0001028', date: '08/02/2025 04:05 PM', register: 'DOSPS1-102', type: 'المبيعات', total: 273.0,
      customer: { id: 'CU0105388225', name: 'أحمد', phone: '0559895536' },
      items: [
        { sku: '10111010111300-1006', name: 'لينك أسود رجالي 150 مل', qty: 1, origPrice: 248, price: 124 },
        { sku: '10111010111200-1006', name: 'لينك أسود رجالي 200 مل', qty: 1, origPrice: 298, price: 149 }
      ],
      payments: [{ method: 'شبكة', currency: 'SAR', amount: 273.0 }]
    },
    { receipt: 'DOS0101-1-0001026', date: '08/01/2025 09:41 PM', register: 'DOSPS1-102', type: 'باطل', total: 0.0, customer: null, items: [], payments: [] }
  ];

  const REPORTS_LIST = [
    { id: 'report-sales-by-staff', title: 'المبيعات حسب الموظفين', cols: ['الموظف', 'الفواتير', 'الصافي (SAR)'], rows: [['EID HASAAN SALIM (11049)', '19', '6,420.00']] },
    { id: 'report-hourly', title: 'تخزين المبيعات حسب الساعة', cols: ['الساعة', 'عدد الفواتير', 'المبيعات'], rows: [['04:00 PM - 05:00 PM', '8', '2,410.00'], ['09:00 PM - 10:00 PM', '11', '3,890.00']] },
    { id: 'report-register', title: 'تخزين المبيعات حسب السجل', cols: ['السجل', 'الفواتير', 'الإجمالي'], rows: [['DOSPS1-102', '24', '8,240.00']] },
    { id: 'report-top-10', title: 'أهم 10 منتجات', cols: ['الصنف', 'الكمية المباعة', 'الإجمالي (SAR)'], rows: [['لينك أسود رجالي 150 مل', '18', '2,232.00'], ['لينك أسود رجالي 200 مل', '14', '2,086.00']] },
    { id: 'report-returns', title: 'تخزين حركات الإرجاع', cols: ['الإيصال', 'الصنف', 'المبلغ'], rows: [['DOS0101-1-0001021', 'لينك أسود 200 مل', '-149.00']] },
    { id: 'report-discount', title: 'تخزين المبيعات حسب الخصم', cols: ['العرض', 'الإجمالي'], rows: [['تخفيضات 30% إلى 75%', '5,940.00']] },
    { id: 'report-payment-type', title: 'مبيعات المتجر حسب نوع الدفع', cols: ['الطريقة', 'الإجمالي'], rows: [['نقدي', '2,150.00'], ['شبكة', '4,820.00']] },
    { id: 'report-price-override', title: 'تجاوزات سعر المتجر', cols: ['الحالة'], rows: [['لا توجد تجاوزات']] },
    { id: 'report-void-lines', title: 'تفاصيل بنود المتجر الملغية', cols: ['الإيصال'], rows: [['DOS0101-1-0001025']] },
    { id: 'report-return-staff', title: 'المبيعات المسترجعة حسب فريق العمل', cols: ['المندوب', 'المرتجع'], rows: [['محمد إبراهيم 3535', '-149.00']] },
    { id: 'report-daily-summary', title: 'ملخص اليوم', cols: ['البند', 'القيمة'], rows: [['صافي المبيعات', '8,240.00 SAR']] },
    { id: 'report-sync-dl', title: 'حالة تنزيل مزامنة البيانات', cols: ['الحالة'], rows: [['متصل ✓']] },
    { id: 'report-sync-ul', title: 'حالة تحميل مزامنة البيانات', cols: ['الحالة'], rows: [['متصل ✓']] },
    { id: 'report-return-draft', title: 'دفاتر اليومية للارتجاع (مسودة)', cols: ['المسودة'], rows: [['لا توجد مسودات']] },
    { id: 'report-sales-by-salesperson', title: 'المبيعات حسب مندوب المبيعات', cols: ['المندوب', 'الفواتير', 'الصافي (SAR)'], rows: [['محمد إبراهيم عبدالفتاح (3535)', '11', '4,180.00'], ['أحمد رضا أحمد (3636)', '9', '3,020.00']] }
  ];

  const STORAGE_KEY = 'deraah_lms_completed_v2';
  let completedMap = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  let statusFilter = 'all'; // 'all' | 'done' | 'todo'
  let searchFilter = '';
  let currentLesson = CURRICULUM.lessons[0];
  let mode = 'idle';
  let stepIndex = 0;
  let demoPaused = false;
  let demoToken = 0;
  let muted = false;
  let mistakes = 0;
  let currentAudio = null;
  let currentAudioResolve = null;
  let pos = {};

  // DOM refs
  const $dashboard = document.getElementById('lmsDashboard');
  const $player = document.getElementById('lessonPlayer');
  const $sectionsContainer = document.getElementById('sectionsContainer');
  const $lmsSearchInput = document.getElementById('lmsSearchInput');
  const $statusFilters = document.getElementById('statusFilters');
  const $playerTitle = document.getElementById('playerTitle');
  const $playerStepsBar = document.getElementById('playerStepsBar');
  const $winTitleLabel = document.getElementById('winTitleLabel');
  const $scWindow = document.getElementById('scWindow');
  const $scRoot = document.getElementById('scRoot');
  const $simPulseRing = document.getElementById('simPulseRing');
  const $simCursor = document.getElementById('simCursor');
  const $simRipple = document.getElementById('simRipple');
  const $pauseHud = document.getElementById('pauseHud');
  const $simOverlay = document.getElementById('simOverlay');
  const $practiceToast = document.getElementById('practiceToast');
  const $floatingCaption = document.getElementById('floatingCaption');
  const $captionBadge = document.getElementById('captionBadge');
  const $captionText = document.getElementById('captionText');
  const $btnBackToCards = document.getElementById('btnBackToCards');
  const $btnReplay = document.getElementById('btnReplay');
  const $btnExam = document.getElementById('btnExam');
  const $btnMute = document.getElementById('btnMute');

  function resetPosState(lesson) {
    const init = lesson.initialState || {};
    pos = {
      screen: lesson.initialScreen || 'home',
      navOpen: false,
      drawer: null,
      salesSubmenu: null,
      shiftOpen: init.shiftOpen ?? true,
      hardwareEnabled: init.hardwareEnabled ?? true,
      signinOperator: '', signinPassword: '', pwdOld: '', pwdNew: '', pwdConfirm: '',
      numpadValue: '', startAmount: '0.00', searchQuery: '', searchDropdownOpen: false,
      searchContext: 'sales', selectedProductSku: null, lookupResultProduct: null,
      journalSelectedReceipt: 'DOS0101-1-0001027', journalTab: 'lines',
      reportModal: null, receiptModal: null, salesTab: 'lines',
      cart: JSON.parse(JSON.stringify(init.cart || [])),
      selectedCartIdx: 0, expandedCartIdx: null,
      payments: JSON.parse(JSON.stringify(init.payments || [])),
      selectedPaymentIdx: null,
      customer: init.customer ? JSON.parse(JSON.stringify(init.customer)) : null,
      salesman: 'محمد إبراهيم عبدالفتاح 3535', couponApplied: null,
      custSearchScope: 'this_store', custSearchedAllStores: false,
      custType: 'المؤسسة', custFirstName: '', custLastName: '.', custPhone: '0559895536',
      tamaraCustomerReady: init.tamaraCustomerReady ?? true, qitafAmount: 10,
      suspendedSelected: false,
      suspendedList: [{ receipt: 'DOS0101-1-0000096', date: '08/02/2025 04:05 PM', operator: '11049', id: '224', customerName: 'أحمد', total: 124.0, cart: [{ sku: '10111010111300-1006', name: 'لينك أسود رجالي 150 مل', qty: 1, origPrice: 248, price: 124, voided: false }], customer: { id: 'CU0105388225', name: 'أحمد', phone: '0559895536' } }],
      returnSourceInvoice: JOURNAL_INVOICES[1], returnCheckedIndices: new Set(), refundMethodSelected: null,

      // Advanced System (Part 2 — Dynamics 365 F&O + Transfers) State
      foLoginStep: 'email', foEmail: '', foPass: '',
      foStarDeposits: false, foStarOnhand: false, foStarTesters: false,
      onhandFilterOpen: false, onhandFilterText: '', onhandAppliedFilter: '', onhandSorted: false, onhandExcelOpen: false,
      trStorePicked: false, trModeStandard: false, trItemsAdded: false, trStatus: 'Draft',
      foDepSelected: false, foSubModal: null, foTrSelected: false,
      foRemainingUndeposited: init.remainingUndeposited ?? 334,
      foDepositLines: [
        { date: '9/11/2025', empId: '43213', name: 'نوال العنزي', type: 'الحساب البنك', bank: 'RJH-003 الراجحي', amount: '2,302.00', extra: '0.00', status: 'معتمد' },
        { date: '9/12/2025', empId: '43213', name: 'نوال العنزي', type: 'الحساب البنك', bank: 'RJH-003 الراجحي', amount: '2,574.00', extra: '0.00', status: 'تم إرساله' }
      ],
      foNewLine: null,
      foTesterSelected: false,
      foTesterLines: [
        { barcode: '6281123120358', name: 'تيستر عطر ليبان نوار 150 مل', onhand: '6.00', reqQty: '1', status: 'تم إرساله', checked: false },
        { barcode: '6281123120396', name: 'تيستر عطر سوبر دوز 100 مل', onhand: '13.00', reqQty: '1', status: 'تم إرساله', checked: false }
      ],
      foTesterNewLine: null,
      foTesterAllChecked: false,
      foTesterWorkflowChecked: false
    };
  }

  // ==================== AUDIO ====================
  function stopAudio() {
    if (currentAudio) {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (currentAudioResolve) {
      const fn = currentAudioResolve;
      currentAudioResolve = null;
      fn();
    }
  }

  function playChime(ok) {
    if (muted) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (ok) {
        osc.frequency.setValueAtTime(660, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.11);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.start(); osc.stop(ctx.currentTime + 0.16);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        osc.start(); osc.stop(ctx.currentTime + 0.19);
      }
    } catch (_) {}
  }

  function speakStep(lessonId, step) {
    return new Promise((resolve) => {
      stopAudio();
      if (muted) { setTimeout(resolve, 600); return; }
      const audio = new Audio(`audio/${lessonId}_${step.id}.mp3`);
      audio.playbackRate = 0.94; // Comfortable, clear, unhurried training rhythm
      currentAudio = audio;
      let doneFlag = false;
      const done = () => {
        if (doneFlag) return;
        doneFlag = true;
        if (currentAudio === audio) currentAudio = null;
        if (currentAudioResolve === done) currentAudioResolve = null;
        resolve();
      };
      currentAudioResolve = done;
      audio.onended = done;
      audio.onerror = () => {
        if ('speechSynthesis' in window) {
          const u = new SpeechSynthesisUtterance(step.narration);
          u.lang = 'ar-EG';
          u.rate = 0.96;
          u.onend = done;
          u.onerror = () => setTimeout(done, 1100);
          window.speechSynthesis.speak(u);
        } else {
          setTimeout(done, 1200);
        }
      };
      audio.play().catch(() => { if (!demoPaused) audio.onerror(); });
    });
  }

  // ==================== VIEW 1: DARK SECTIONED LMS CARDS ====================
  function renderDashboard() {
    const doneCount = Object.keys(completedMap).length;
    const total = CURRICULUM.lessons.length;
    const pct = Math.round((doneCount / total) * 100);
    document.getElementById('navProgressText').textContent = `${doneCount} / ${total} مكتمل`;
    document.getElementById('navProgressFill').style.width = `${pct}%`;

    const q = searchFilter.trim().toLowerCase();
    const sectionsHTML = CURRICULUM.tracks.map(track => {
      const trackLessons = CURRICULUM.lessons.filter(l => {
        if (l.trackId !== track.id) return false;
        const isDone = !!completedMap[l.id];
        if (statusFilter === 'done' && !isDone) return false;
        if (statusFilter === 'todo' && isDone) return false;
        if (q && !l.title.toLowerCase().includes(q) && !track.title.toLowerCase().includes(q)) return false;
        return true;
      });
      if (trackLessons.length === 0) return '';
      const trackDone = trackLessons.filter(l => completedMap[l.id]).length;
      return `
        <section class="lms-section">
          <div class="lms-section-head ${track.id === 'advanced' ? 'advanced' : ''}">
            <h2>${track.id === 'advanced' ? '⚡ ' : ''}${track.title}</h2>
            <div class="lms-section-line"></div>
            <span class="lms-section-count">${trackDone} / ${trackLessons.length}</span>
          </div>
          <div class="cards-grid">
            ${trackLessons.map(l => {
              const done = !!completedMap[l.id];
              const ico = done ? '✓' : (ICONS[l.icon] || l.number);
              return `
                <article class="topic-card ${done ? 'completed' : ''}" data-lesson-id="${l.id}">
                  <div class="card-icon-wrap">${ico}</div>
                  <h3 class="card-title">${l.title}</h3>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('');

    $sectionsContainer.innerHTML = sectionsHTML || `<div style="text-align:center;color:#94a3b8;padding:60px 20px;">لا توجد مواضيع مطابقة للبحث</div>`;
    $sectionsContainer.querySelectorAll('.topic-card').forEach(card => {
      card.onclick = () => {
        const lesson = CURRICULUM.lessons.find(l => l.id === card.dataset.lessonId);
        if (lesson) openLesson(lesson);
      };
    });
  }

  $lmsSearchInput.addEventListener('input', (e) => { searchFilter = e.target.value; renderDashboard(); });
  $statusFilters.querySelectorAll('.filter-pill').forEach(btn => {
    btn.onclick = () => {
      $statusFilters.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      statusFilter = btn.dataset.status;
      renderDashboard();
    };
  });

  function showDashboard() {
    demoToken++;
    stopAudio();
    mode = 'idle';
    demoPaused = false;
    $pauseHud.style.display = 'none';
    $simOverlay.style.display = 'none';
    $simCursor.classList.remove('visible');
    $simPulseRing.classList.remove('visible');
    $player.classList.remove('active');
    $dashboard.classList.add('active');
    renderDashboard();
  }

  function openLesson(lesson) {
    currentLesson = lesson;
    $playerTitle.textContent = `${lesson.number}. ${lesson.title}`;
    $dashboard.classList.remove('active');
    $player.classList.add('active');
    runDemo();
  }

  function renderPlayerStepsBar() {
    $playerStepsBar.innerHTML = currentLesson.steps.map((_, idx) => {
      let cls = 'step-dot';
      if (idx < stepIndex) cls += ' done';
      else if (idx === stepIndex) cls += ' current';
      return `<span class="${cls}"></span>`;
    }).join('');
  }

  function toggleDemoPause() {
    if (mode !== 'demo' || $simOverlay.style.display !== 'none') return;
    demoPaused = !demoPaused;
    $pauseHud.style.display = demoPaused ? 'flex' : 'none';
    if (demoPaused) {
      if (currentAudio) currentAudio.pause();
      if ('speechSynthesis' in window) window.speechSynthesis.pause();
    } else {
      if (currentAudio) currentAudio.play().catch(() => {});
      if ('speechSynthesis' in window) window.speechSynthesis.resume();
    }
  }

  $scWindow.addEventListener('click', (e) => {
    if (mode === 'demo' && $simOverlay.style.display === 'none') {
      e.stopPropagation();
      toggleDemoPause();
    }
  });

  // ==================== SHARED HELPERS ====================
  function calcCartTotals() {
    const activeItems = pos.cart.filter(i => !i.voided);
    const grossTotal = activeItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const couponDiscount = pos.couponApplied ? Math.min(20, grossTotal * 0.1) : 0;
    const finalTotal = +(grossTotal - couponDiscount).toFixed(2);
    const subtotal = +(finalTotal / 1.15).toFixed(2);
    const vat = +(finalTotal - subtotal).toFixed(2);
    const origSum = activeItems.reduce((sum, i) => sum + i.origPrice * Math.abs(i.qty), 0);
    const totalDiscount = +(Math.max(0, origSum - Math.abs(finalTotal))).toFixed(2);
    const paid = pos.payments.filter(p => !p.voided).reduce((s, p) => s + p.amount, 0);
    const due = +(finalTotal - paid).toFixed(2);
    return { linesCount: activeItems.length, qtySum: activeItems.reduce((s, i) => s + i.qty, 0), subtotal, vat, finalTotal, totalDiscount, paid: +paid.toFixed(2), due };
  }

  function deraahWatermarkHTML() { return `<div class="sc-deraah-watermark"><img src="assets/deraah-logo.png" alt="DERAAH" /></div>`; }
  function circuitSvgHTML() { return `<svg class="sc-circuit-bg" viewBox="0 0 1200 650" preserveAspectRatio="none"><g stroke="#e89cc2" stroke-width="2" fill="none" opacity="0.5"><path d="M520 650 L520 430 L640 310 L820 310" /><path d="M560 650 L560 470 L680 350 L920 350" /><path d="M460 650 L460 390 L380 310 L210 310" /></g></svg>`; }

  function renderNumpad(simId, title, placeholderValue) {
    const val = pos.numpadValue !== '' ? pos.numpadValue : (placeholderValue ?? '');
    return `<div class="sc-numpad-wrap" data-sim-id="${simId}"><div style="font-size:12px;color:#475569;margin-bottom:4px;text-align:right;">${title}</div><div class="sc-numpad-display" id="numpadDisplay">${val || '0'}</div><div class="sc-numpad-grid"><button class="sc-num-key" data-numpad-key="7">7</button><button class="sc-num-key" data-numpad-key="8">8</button><button class="sc-num-key" data-numpad-key="9">9</button><button class="sc-num-key" data-numpad-key="back">⌫</button><button class="sc-num-key" data-numpad-key="4">4</button><button class="sc-num-key" data-numpad-key="5">5</button><button class="sc-num-key" data-numpad-key="6">6</button><button class="sc-num-key" data-numpad-key="clear">✕</button><button class="sc-num-key" data-numpad-key="1">1</button><button class="sc-num-key" data-numpad-key="2">2</button><button class="sc-num-key" data-numpad-key="3">3</button><button class="sc-num-key enter" data-numpad-key="enter">↵</button><button class="sc-num-key" data-numpad-key=".">.</button><button class="sc-num-key" data-numpad-key="0">0</button><button class="sc-num-key" data-numpad-key="00">00</button></div></div>`;
  }

  // ==================== FINANCE & OPERATIONS (ADVANCED SYSTEM) SCREENS ====================
  function renderFOTopBar(breadcrumb) {
    return `
      <div class="fo-topbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <strong style="font-family:'Segoe UI',sans-serif">Finance and Operations</strong>
          <span style="opacity:.75;font-size:12px">| ${breadcrumb}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;direction:ltr;font-family:'Segoe UI',sans-serif;">
          <span style="background:rgba(255,255,255,0.14);padding:2px 8px;border-radius:3px;font-size:11px;font-weight:700">DRTR</span>
          <span style="font-size:11px;opacity:.85">DTSPS1-500</span>
        </div>
      </div>
    `;
  }

  function renderFOSignIn() {
    return `
      <div class="sc-signin-screen" style="background:linear-gradient(135deg,#fff 40%,#fce7f3 100%);">
        ${circuitSvgHTML()}
        <div class="sc-signin-box" style="z-index:2;width:410px;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
            <img src="assets/deraah-logo.png" alt="DERAAH" style="height:34px" />
            <strong style="font-size:15px;color:#0f172a">Deraah Trading Co. (F&O)</strong>
          </div>
          <h2 style="font-size:21px;font-weight:600;margin-bottom:10px;">Sign in</h2>
          ${pos.foLoginStep === 'email' ? `
            <div class="sc-field">
              <label>Branch Email (dtsps1-XXX@deraah.com.sa)</label>
              <input type="text" class="sc-input" data-sim-id="fo-login-email" value="${pos.foEmail}" placeholder="dtsps1-500@deraah.com.sa" />
            </div>
            <button class="sc-btn-blue" style="width:100%" data-sim-id="fo-login-next">Next</button>
          ` : `
            <div style="font-size:12px;color:#475569;margin-bottom:10px;">${pos.foEmail || 'dtsps1-500@deraah.com.sa'}</div>
            <div class="sc-field">
              <label>Password</label>
              <input type="password" class="sc-input" data-sim-id="fo-login-pass" value="${pos.foPass}" placeholder="••••••••" />
            </div>
            <button class="sc-btn-blue" style="width:100%" data-sim-id="fo-login-submit">Sign in</button>
          `}
        </div>
      </div>
    `;
  }

  function renderFOHome() {
    return `
      ${renderFOTopBar('لوحة المعلومات الافتراضية')}
      <div class="fo-layout">
        <aside class="fo-sidebar">
          <div style="font-size:12px;font-weight:800;color:var(--ms-blue);margin-bottom:6px;">★ المفضلة</div>
          <div class="fo-nav-link" data-sim-id="fo-fav-deposits"><span>شاشة الإيداع البنكي الجديدة</span><span>🏦</span></div>
          <div class="fo-nav-link" data-sim-id="fo-fav-onhand"><span>Deraah Onhand List</span><span>📑</span></div>
          <div class="fo-nav-link" data-sim-id="fo-fav-testers"><span>Testers requisitions summary</span><span>🧪</span></div>

          <div style="font-size:12px;font-weight:800;color:#475569;margin:16px 0 6px;border-top:1px solid #d2d0ce;padding-top:10px;">وحدات نمطية (أضف للمفضلة)</div>
          <div class="fo-nav-link">
            <span>شاشة الإيداع البنكي الجديدة</span>
            <button class="fo-star ${pos.foStarDeposits ? 'starred' : ''}" data-sim-id="fo-star-deposits">★</button>
          </div>
          <div class="fo-nav-link">
            <span>Deraah Onhand List</span>
            <button class="fo-star ${pos.foStarOnhand ? 'starred' : ''}" data-sim-id="fo-star-onhand">★</button>
          </div>
          <div class="fo-nav-link">
            <span>Testers requisitions summary</span>
            <button class="fo-star ${pos.foStarTesters ? 'starred' : ''}" data-sim-id="fo-star-testers">★</button>
          </div>
        </aside>
        <div style="flex:1;padding:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
          <img src="assets/deraah-logo.png" alt="DERAAH" style="height:64px" />
          <h3 style="font-size:20px;color:#0f172a">Deraah Trading Co. — شركة درعه للتجارة</h3>
          <p style="font-size:13px;color:#64748b">اختر الشاشة من قائمة «المفضلة» أو اضغط النجمة ★ لتثبيت شاشاتك اليومية</p>
        </div>
      </div>
    `;
  }

  function renderFOOnhand() {
    let rows = [...ONHAND_DATA];
    if (pos.onhandAppliedFilter) rows = rows.filter(r => r.name.includes(pos.onhandAppliedFilter));
    if (pos.onhandSorted) rows.sort((a, b) => b.uprice - a.uprice);
    return `
      ${renderFOTopBar('إدارة المخزون > Deraah Onhand List')}
      <div class="fo-ribbon">
        <span style="font-size:12px;color:#475569;margin-left:auto">Last update datetime: <strong>9/11/2025 07:47:45 PM</strong></span>
        <button class="fo-btn excel" data-sim-id="onhand-excel-btn">📊 تصدير إلى Excel</button>
      </div>
      <div style="flex:1;padding:14px 18px;overflow:auto;position:relative;">
        <table class="sc-table">
          <thead>
            <tr>
              <th>رقم الصنف</th>
              <th data-sim-id="onhand-col-name" style="cursor:pointer;color:var(--ms-blue);text-decoration:underline">الاسم ▾</th>
              <th>المستودع</th>
              <th>القسم</th>
              <th data-sim-id="onhand-col-uprice" style="cursor:pointer;color:var(--ms-blue);text-decoration:underline">U Price ${pos.onhandSorted ? '↓' : '▾'}</th>
              <th>الفعلي النهائي</th>
              <th>مبيعات غير مرحل</th>
              <th>الفعلي المتاح</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `<tr><td>${r.sku}</td><td><strong>${r.name}</strong></td><td>${r.wh}</td><td>${r.dept}</td><td><strong>${r.uprice.toFixed(2)}</strong></td><td style="font-weight:800;color:var(--ms-blue)">${r.finalQty}</td><td>${r.unposted}</td><td>${r.avail}</td></tr>`).join('')}
          </tbody>
        </table>
        ${pos.onhandFilterOpen ? `
          <div class="sc-modal-overlay">
            <div style="width:340px;background:#fff;padding:18px;border-radius:6px;box-shadow:0 14px 35px rgba(0,0,0,0.3);">
              <h4 style="margin-bottom:10px;">تصفية عمود: الاسم</h4>
              <input type="text" class="sc-input" data-sim-id="onhand-filter-input" value="${pos.onhandFilterText}" placeholder="اكتب مثلاً: تيستر" style="margin-bottom:12px;" />
              <button class="sc-btn-blue" style="width:100%" data-sim-id="onhand-filter-apply">تطبيق</button>
            </div>
          </div>
        ` : ''}
        ${pos.onhandExcelOpen ? `
          <div class="sc-modal-overlay">
            <div style="width:360px;background:#fff;padding:18px;border-radius:6px;box-shadow:0 14px 35px rgba(0,0,0,0.3);">
              <h4 style="margin-bottom:8px;">📊 تصدير إلى Microsoft Excel</h4>
              <p style="font-size:12.5px;color:#475569;margin-bottom:14px;">الملف الجاهز: <strong>DRTROnhandData.xlsx</strong></p>
              <button class="sc-btn-blue" style="width:100%;background:#107c41" data-sim-id="onhand-excel-download">⬇ تنزيل ملف Excel</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderFODeposits() {
    return `
      ${renderFOTopBar('البيع بالتجزئة والتجارة > شاشة الإيداع البنكي الجديدة')}
      <div class="fo-ribbon">
        <button class="fo-btn primary" data-sim-id="fo-dep-edit-btn">✎ تحرير</button>
        <button class="fo-btn" data-sim-id="fo-btn-sales-daily">📊 مبيعات البائعين بالأيام</button>
        <button class="fo-btn" data-sim-id="fo-btn-sales-store">👥 مبيعات البائعين بالمعرض</button>
        <button class="fo-btn" data-sim-id="fo-btn-tamara-tx">🛍️ حركات تمارا</button>
        <button class="fo-btn" data-sim-id="fo-btn-transfer-from">🚚 التحويل من المعرض</button>
      </div>
      <div style="flex:1;padding:14px 18px;overflow:auto;">
        <table class="sc-table">
          <thead><tr><th>رقم اليومية</th><th>الشهر</th><th>السنة</th><th>رقم المتجر</th><th>اسم المعرض</th><th>رقم الشبكة الأساسية</th></tr></thead>
          <tbody>
            <tr class="${pos.foDepSelected ? 'selected' : ''}" data-sim-id="fo-dep-row-current">
              <td><strong>DRTR-035431</strong></td><td>9</td><td>2025</td><td>DT020174</td><td>م 999 العثيم مول الربوة 3 - الرياض</td><td>1851537224</td>
            </tr>
            <tr><td>DRTR-034812</td><td>8</td><td>2025</td><td>DT020174</td><td>م 999 العثيم مول الربوة 3 - الرياض</td><td>1851537224</td></tr>
          </tbody>
        </table>
      </div>
      ${pos.foSubModal ? renderFOSubModal() : ''}
    `;
  }

  function renderFOSubModal() {
    if (pos.foSubModal === 'transfer_from') {
      return `
        <div class="sc-modal-overlay">
          <div style="width:620px;max-width:95%;background:#fff;border-radius:6px;padding:18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <h4>🚚 التحويل من المعرض (طلبات التحويل الصادرة)</h4>
              <button class="fo-btn primary" data-sim-id="fo-btn-print-transfer">🖨️ طباعة طلب التحويل</button>
            </div>
            <table class="sc-table">
              <thead><tr><th>رقم أمر التحويل</th><th>إلى معرض</th><th>الحالة</th><th>التاريخ</th></tr></thead>
              <tbody>
                <tr class="${pos.foTrSelected ? 'selected' : ''}" data-sim-id="fo-tr-row-1271487">
                  <td><strong>DRTR-1271487</strong></td><td>م 113 أبها ريحانة أبها</td><td>تم الشحن</td><td>9/14/2025</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    const cfg = {
      sales_daily: { title: 'مبيعات البائعين بالأيام', cols: ['التاريخ', 'الرقم الوظيفي', 'اسم الموظف', 'صافي المبيعات', 'بيع نقدي', 'بيع غير نقدي'], rows: [['9/14/2025', '3535', 'محمد إبراهيم عبدالفتاح', '3,420.00', '980.00', '2,440.00'], ['9/14/2025', '3636', 'أحمد رضا أحمد', '2,890.00', '740.00', '2,150.00']] },
      sales_store: { title: 'مبيعات البائعين بالمعرض (الشهر كامل)', cols: ['الرقم الوظيفي', 'اسم الموظف', 'إجمالي الشهر (SAR)'], rows: [['3535', 'محمد إبراهيم عبدالفتاح', '48,120.00'], ['3636', 'أحمد رضا أحمد', '41,650.00']] },
      tamara_tx: { title: 'حركات تمارا — مراجعة حالة الإدخال والتحقق', cols: ['رقم الحركة', 'رقم الإيصال', 'الإجمالي', 'حالة الإدخال', 'حالة التحقق من الصحة'], rows: [['DT-00921', 'DOS0101-1-0001028', '420.00', 'مرحل ✓', 'ناجح ✓'], ['DT-00922', 'DOS0101-1-0001031', '310.00', 'بلا ⚠️ (أرسل للدعم)', 'بلا ⚠️']] }
    }[pos.foSubModal];
    return `
      <div class="sc-modal-overlay">
        <div style="width:650px;max-width:95%;background:#fff;border-radius:6px;padding:18px;">
          <h4 style="margin-bottom:12px;">${cfg.title}</h4>
          <table class="sc-table">
            <thead><tr>${cfg.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
            <tbody>${cfg.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
          <div style="margin-top:14px;text-align:left;"><button class="sc-btn-blue" data-sim-id="fo-submodal-close">رجوع</button></div>
        </div>
      </div>
    `;
  }

  function renderFODepositEdit() {
    return `
      ${renderFOTopBar('شاشة الإيداع البنكي الجديدة > DRTR-035431 (تحرير)')}
      <div style="flex:1;padding:14px 18px;overflow:auto;">
        <div class="fo-summary-grid">
          <div class="fo-kpi"><small>إجمالي مبيعات الشهر النقدية</small><strong>7,604.00</strong></div>
          <div class="fo-kpi"><small>إجمالي الإيداعات المعتمدة</small><strong>${(7604 - pos.foRemainingUndeposited).toFixed(2)}</strong></div>
          <div class="fo-kpi" style="border-right-color:#e11d74"><small>باقي المبالغ غير المودعة</small><strong style="color:#e11d74">${pos.foRemainingUndeposited.toFixed(2)}</strong></div>
          <div class="fo-kpi"><small>رقم الشبكة الأساسية</small><strong>1851537224</strong></div>
        </div>

        <div class="fo-ribbon" style="border:1px solid #d2d0ce;border-radius:4px;margin-bottom:10px;">
          <strong style="margin-left:10px;">سطور دفتر اليومية</strong>
          <button class="fo-btn primary" data-sim-id="fo-line-new-btn">+ جديد</button>
          <button class="fo-btn" style="background:#059669;color:#fff" data-sim-id="fo-line-approve-btn">✔ اعتماد سطر</button>
        </div>

        ${pos.foNewLine ? `
          <div style="background:#eff6ff;border:1px solid #93c5fd;border-radius:6px;padding:12px;margin-bottom:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
            <div><label style="font-size:11px;font-weight:700">رقم المودع</label><input class="sc-input" data-sim-id="fo-line-empid" value="${pos.foNewLine.empId}" placeholder="43213" /></div>
            <div>
              <label style="font-size:11px;font-weight:700">نوع حركة الإيداع</label>
              <div style="display:flex;gap:4px;">
                <button class="${pos.foNewLine.type === 'الحساب البنك' ? 'sc-btn-blue' : 'sc-btn-white'}" style="height:36px;font-size:11px;flex:1" data-sim-id="fo-line-type-bank">الحساب البنك</button>
                <button class="${pos.foNewLine.type === 'شبكات تحت التسوية' ? 'sc-btn-blue' : 'sc-btn-white'}" style="height:36px;font-size:11px;flex:1" data-sim-id="fo-line-type-settlement">شبكات تحت التسوية</button>
              </div>
            </div>
            <div><label style="font-size:11px;font-weight:700">الحساب</label><input class="sc-input" value="${pos.foNewLine.bank}" readonly style="background:#f8fafc" /></div>
            <div><label style="font-size:11px;font-weight:700">مبلغ الإيداع النقدي</label><input class="sc-input" data-sim-id="fo-line-amount" value="${pos.foNewLine.amount}" placeholder="0.00" /></div>
            <div><label style="font-size:11px;font-weight:700">مبلغ مودع إضافي (حالة الزيادة)</label><input class="sc-input" data-sim-id="fo-line-extra" value="${pos.foNewLine.extra}" placeholder="0.00" /></div>
          </div>
        ` : ''}

        <table class="sc-table">
          <thead><tr><th>التاريخ</th><th>رقم المودع</th><th>نوع الحركة</th><th>الحساب</th><th>مبلغ الإيداع النقدي</th><th>مودع إضافي</th><th>حالة سير العمل</th></tr></thead>
          <tbody>
            ${pos.foDepositLines.map(l => `<tr><td>${l.date}</td><td>${l.empId}</td><td>${l.type}</td><td>${l.bank}</td><td><strong>${l.amount}</strong></td><td>${l.extra}</td><td><span class="fo-badge ${l.status === 'معتمد' ? 'approved' : 'sent'}">${l.status}</span></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderFOTesters() {
    return `
      ${renderFOTopBar('إدارة المخزون > Testers requisitions summary')}
      <div class="fo-ribbon">
        <button class="fo-btn primary" data-sim-id="fo-tester-edit-btn">✎ تحرير</button>
        <button class="fo-btn">+ جديد</button>
      </div>
      <div style="flex:1;padding:14px 18px;overflow:auto;">
        <table class="sc-table">
          <thead><tr><th>رقم اليومية</th><th>الشهر</th><th>السنة</th><th>المعرض</th><th>الكمية المطلوبة</th><th>الكمية المعتمدة</th></tr></thead>
          <tbody>
            <tr class="${pos.foTesterSelected ? 'selected' : ''}" data-sim-id="fo-tester-row-current">
              <td><strong>DRTR-033410</strong></td><td>9</td><td>2025</td><td>م 999 العثيم مول الربوة 3</td><td>47.00</td><td>47.00</td>
            </tr>
            <tr><td>DRTR-017231</td><td>8</td><td>2025</td><td>م 999 العثيم مول الربوة 3</td><td>41.00</td><td>41.00</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function renderFOTestersEdit() {
    return `
      ${renderFOTopBar('Testers requisitions summary > DRTR-033410 (تحرير)')}
      <div class="fo-ribbon">
        <button class="fo-btn primary" data-sim-id="fo-tester-new-line">+ جديد</button>
        <button class="fo-btn" style="background:#059669;color:#fff" data-sim-id="fo-tester-approve-btn">✔ اعتماد سطر</button>
        <button class="fo-btn" data-sim-id="fo-tester-check-workflow">🔍 فحص Workflow status (ليس: تم إرساله)</button>
      </div>
      <div style="flex:1;padding:14px 18px;overflow:auto;">
        ${pos.foTesterNewLine ? `
          <div style="background:#eff6ff;border:1px solid #93c5fd;border-radius:6px;padding:12px;margin-bottom:12px;display:flex;gap:12px;align-items:flex-end;">
            <div style="flex:1">
              <label style="font-size:11px;font-weight:700;display:block;margin-bottom:4px;">الكود الشريطي</label>
              <button class="sc-btn-blue" style="width:100%" data-sim-id="fo-tester-pick-barcode">${pos.foTesterNewLine.barcode ? `${pos.foTesterNewLine.name} (Onhand: 4.00)` : 'اختر: لينك أسود رجالي 100 مل ▾'}</button>
            </div>
            <div style="width:160px">
              <label style="font-size:11px;font-weight:700;display:block;margin-bottom:4px;">Requested Qty</label>
              <input class="sc-input" data-sim-id="fo-tester-req-qty" value="${pos.foTesterNewLine.reqQty}" placeholder="1" />
            </div>
          </div>
        ` : ''}
        ${pos.foTesterWorkflowChecked ? `
          <div style="background:#ecfdf5;border:1px solid #10b981;color:#065f46;padding:14px;border-radius:6px;margin-bottom:12px;font-weight:700;">
            ✓ نتيجة فلتر (Workflow status ليس: تم إرساله): 0 سطور — جميع طلبات التساتر تم إرسالها بنجاح!
          </div>
        ` : ''}
        <table class="sc-table">
          <thead><tr><th><input type="checkbox" data-sim-id="fo-tester-select-all" ${pos.foTesterAllChecked ? 'checked' : ''} style="width:16px;height:16px;cursor:pointer" /></th><th>الكود الشريطي</th><th>الصنف</th><th>Onhand Qty</th><th>Requested Qty</th><th>Workflow status</th></tr></thead>
          <tbody>
            ${pos.foTesterLines.map(l => `<tr class="${l.checked ? 'selected' : ''}"><td><input type="checkbox" ${l.checked ? 'checked' : ''} style="pointer-events:none" /></td><td>${l.barcode}</td><td><strong>${l.name}</strong></td><td>${l.onhand}</td><td>${l.reqQty}</td><td><span class="fo-badge ${l.status === 'تم إرساله' ? 'sent' : 'draft'}">${l.status}</span></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderTransfersList() {
    return `
      <div style="flex:1;padding:16px 22px;overflow:auto;">
        <h3 style="margin-bottom:10px;">التحويلات الصادرة والواردة</h3>
        <table class="sc-table">
          <thead><tr><th>رقم الطلب</th><th>النوع</th><th>إلى معرض</th><th>وضع التسليم</th><th>الحالة</th></tr></thead>
          <tbody>
            <tr class="selected"><td><strong>DRTR-1271487</strong></td><td>تحويل للخارج</td><td>DT11122102 م 113 أبها</td><td>Standard</td><td><span class="fo-badge ${pos.trStatus === 'Shipped' ? 'approved' : 'draft'}">${pos.trStatus}</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="sc-appbar">
        <button class="sc-appbar-btn" data-sim-id="tr-new-btn"><span class="ico">➕</span><span>جديد (تحويل للخارج)</span></button>
      </div>
    `;
  }

  function renderTransferLines() {
    return `
      <div style="flex:1;padding:16px 22px;overflow:auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h3>أمر تحويل صادر — DRTR-1271487 (إلى م 113 أبها)</h3>
          <span class="fo-badge ${pos.trStatus === 'Shipped' ? 'approved' : pos.trStatus === 'Created' ? 'sent' : 'draft'}">الحالة: ${pos.trStatus}</span>
        </div>
        <table class="sc-table">
          <thead><tr><th>رقم المنتج</th><th>الصنف</th><th>الكمية</th><th>حالة الشحن</th></tr></thead>
          <tbody>
            ${pos.trItemsAdded ? `<tr class="selected"><td>10111010111300-1006</td><td><strong>لينك أسود رجالي 150 مل</strong></td><td><strong>5</strong></td><td>${pos.trStatus === 'Shipped' ? 'تم الشحن بالكامل ✓' : 'قيد التجهيز'}</td></tr>` : `<tr><td colspan="4" style="text-align:center;color:#64748b;padding:24px;">لا توجد أصناف بعد — اضغط «إضافة منتج للتحويل»</td></tr>`}
          </tbody>
        </table>
      </div>
      <div class="sc-appbar">
        <button class="sc-appbar-btn" data-sim-id="tr-add-item-btn"><span class="ico">➕</span><span>إضافة منتج للتحويل</span></button>
        <button class="sc-appbar-btn" data-sim-id="tr-save-btn"><span class="ico">💾</span><span>حفظ وتنفيذ</span></button>
        <button class="sc-appbar-btn" data-sim-id="tr-ship-all-btn"><span class="ico">🚚</span><span>شحن الكل</span></button>
      </div>
    `;
  }

  // ==================== PART 1 STORE COMMERCE RENDERING ====================
  function getPageTitle() {
    const titles = {
      home: 'الصفحة الرئيسية', declare_start: 'إعلان مبلغ البدء', tender_count: 'جرد الصندوق',
      change_password: 'تغيير كلمة المرور', price_check: 'استعلام عن السعر', inventory_lookup: 'البحث في المخزون',
      product_search_results: 'نتائج البحث: معرض 102 درعه للعود العثيم مول خريص', journal: 'الحركات',
      reports: 'عرض التقارير', sales: 'الحركة', cash_payment: 'نقدي', customer_search: 'العملاء',
      customer_create: 'عميل جديد', recall_suspended: 'استرداد الحركات', all_discounts: 'كافة الخصومات',
      return_items: 'إرجاع الحركة', transfers_list: 'التحويلات الصادرة والواردة', transfer_lines: 'أمر تحويل صادر'
    };
    return titles[pos.screen] || 'Store Commerce';
  }

  function renderTopBar() {
    const showDropdown = pos.searchDropdownOpen && pos.searchQuery.trim().length > 0;
    return `<div class="sc-topbar"><div class="sc-top-right"><button class="sc-icon-btn" data-sim-id="nav-hamburger">☰</button><span class="sc-page-title">${getPageTitle()}</span></div><div class="sc-search-wrap"><span class="sc-search-icon">🔍</span><input type="text" class="sc-search-input" data-sim-id="topbar-search-input" placeholder="بحث" value="${pos.searchQuery}" />${showDropdown ? `<div class="sc-search-dropdown"><div class="sc-search-drop-item" data-sim-id="search-dropdown-products"><span>🏷️</span> <strong>المنتجات:</strong> <span>${pos.searchQuery}</span></div><div class="sc-search-drop-item" data-sim-id="search-dropdown-customers"><span>👤</span> <strong>العملاء:</strong> <span>${pos.searchQuery}</span></div></div>` : ''}</div><div class="sc-top-left"><div class="sc-user-chip"><div class="sc-avatar">${STORE.operatorInitials}</div><div class="sc-user-meta"><div>...${STORE.operatorName} &nbsp; PM 4:06</div><div style="opacity:.78">${STORE.registerId} &nbsp; 08/02/2025</div></div></div></div></div>`;
  }

  function renderRightRail() {
    const activeCount = pos.cart.filter(i => !i.voided).reduce((s, i) => s + Math.abs(i.qty), 0);
    return `<div class="sc-rail"><button class="sc-rail-btn ${pos.screen === 'home' ? 'active' : ''}" data-sim-id="nav-home">🏠</button><button class="sc-rail-btn">👤</button><button class="sc-rail-btn">📋</button><button class="sc-rail-btn ${pos.screen === 'sales' ? 'active' : ''}" data-sim-id="rail-sales">🛍️</button><div class="sc-rail-badge">${activeCount}</div></div>${pos.navOpen ? `<div class="sc-nav-drawer"><button class="sc-nav-item" data-sim-id="nav-home">🏠 الصفحة الرئيسية</button><button class="sc-nav-item">🏷️ المنتجات</button><button class="sc-nav-item">👤 العملاء</button><button class="sc-nav-item" data-sim-id="nav-sales-transaction">🛍️ الحركة</button></div>` : ''}`;
  }

  function renderDrawer() {
    if (!pos.drawer) return '';
    let content = '';
    if (pos.drawer === 'shift_not_open') content = `<div class="sc-drawer-title">الوردية ليست مفتوحة</div><div class="sc-drawer-sub">ماذا تريد أن تفعل؟</div><div style="display:flex;flex-direction:column;gap:10px;"><button class="sc-btn-blue" data-sim-id="drawer-open-new-shift">فتح وردية جديدة</button><button class="sc-btn-white">استئناف الوردية الحالية</button></div>`;
    else if (pos.drawer === 'hardware_station') content = `<div class="sc-drawer-title">Hardware station</div><div style="padding:12px;background:#f8fafc;border:1px solid #cbd5e1;margin:10px 0;"><strong>localhost</strong></div><div class="sc-drawer-actions"><button class="sc-btn-blue" data-sim-id="hw-manage-btn">إدارة</button><button class="sc-btn-white" data-sim-id="drawer-close">إغلاق</button></div>`;
    else if (pos.drawer === 'hardware_manage') content = `<div class="sc-drawer-title">إدارة محطات الأجهزة</div><div class="sc-toggle-row"><div><div style="font-weight:700;font-size:13px;">استخدام hardware station</div></div><button class="sc-switch ${pos.hardwareEnabled ? 'on' : ''}" data-sim-id="hw-toggle"></button></div><div class="sc-drawer-actions"><button class="sc-btn-blue" data-sim-id="hw-ok-btn">موافق</button></div>`;
    else if (pos.drawer === 'select_salesman') content = `<div class="sc-drawer-title">اختيار مندوب مبيعات</div><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;"><button class="${pos.salesman.includes('3535') ? 'sc-btn-blue' : 'sc-btn-white'}" data-sim-id="salesman-3535">محمد إبراهيم عبدالفتاح 3535</button><button class="sc-btn-white">أحمد رضا أحمد 3636</button></div><div class="sc-drawer-actions"><button class="sc-btn-blue" data-sim-id="salesman-go-tx">الانتقال إلى الحركة</button></div>`;
    else if (pos.drawer === 'change_qty') content = `<div class="sc-drawer-title">تغيير الكمية</div>${renderNumpad('qty-numpad', 'الكمية', pos.numpadValue)}`;
    else if (pos.drawer === 'add_coupon') content = `<div class="sc-drawer-title">إضافة كوبون</div>${renderNumpad('coupon-numpad', 'رمز الكوبون', pos.numpadValue)}`;
    else if (pos.drawer === 'loyalty_program') content = `<div class="sc-drawer-title" style="direction:ltr;text-align:left">Please choose loyalty program</div><div style="display:flex;flex-direction:column;gap:10px;margin-top:14px;direction:ltr"><button class="sc-btn-blue" data-sim-id="loyalty-none">None</button><button class="sc-btn-blue" data-sim-id="loyalty-mokafaati">Mokafaati</button><button class="sc-btn-blue" data-sim-id="loyalty-qitaf">STC Qitaf</button></div>`;
    else if (pos.drawer === 'qitaf_phone') content = `<div class="sc-drawer-title" style="direction:ltr;text-align:left">Qitaf phone number</div><div class="sc-drawer-actions" style="direction:ltr"><button class="sc-btn-white">Manual phone</button><button class="sc-btn-blue" data-sim-id="qitaf-customer-phone">Customer phone</button></div>`;
    else if (pos.drawer === 'qitaf_otp') content = `<div class="sc-drawer-title" style="direction:ltr;text-align:left">Qitaf OTP</div>${renderNumpad('qitaf-otp-numpad', 'OTP', pos.numpadValue)}`;
    else if (pos.drawer === 'qitaf_amount') content = `<div class="sc-drawer-title" style="direction:ltr;text-align:left">Qitaf Amount</div>${renderNumpad('qitaf-amount-numpad', 'Amount (SAR)', pos.numpadValue)}`;
    else if (pos.drawer === 'qitaf_order') content = `<div class="sc-drawer-title" style="direction:ltr;text-align:left">Qitaf order</div><div class="sc-drawer-actions" style="direction:ltr"><button class="sc-btn-white">Void</button><button class="sc-btn-blue" data-sim-id="qitaf-pay-confirm">Pay with Qitaf</button></div>`;
    else if (pos.drawer === 'tamara_phone') content = `<div class="sc-drawer-title" style="direction:ltr;text-align:left">Tamara phone number</div><div class="sc-drawer-actions" style="direction:ltr"><button class="sc-btn-white">Manual phone</button><button class="sc-btn-blue" data-sim-id="tamara-customer-phone">Customer phone</button></div>`;
    else if (pos.drawer === 'tamara_order') content = `<div class="sc-drawer-title" style="direction:ltr;text-align:left">Tamara order</div><div class="sc-drawer-actions" style="direction:ltr"><button class="sc-btn-white">Void</button><button class="sc-btn-blue" data-sim-id="tamara-pay-btn">Pay with Tamara</button></div>`;
    else if (pos.drawer === 'tamara_pending_error') content = `<div class="sc-drawer-title" style="color:#dc2626;direction:ltr;text-align:left">Error</div><div class="sc-drawer-sub" style="direction:ltr;text-align:left;font-weight:700">Tamara order is pending you can not proceed</div><div class="sc-drawer-actions"><button class="sc-btn-blue" data-sim-id="tamara-error-ok">OK</button></div>`;
    else if (pos.drawer === 'void_tx_confirm') content = `<div class="sc-drawer-title">تحذير</div><div class="sc-drawer-sub">هل تريد إلغاء الحركة؟</div><div class="sc-drawer-actions"><button class="sc-btn-blue" data-sim-id="void-tx-yes">نعم</button><button class="sc-btn-white" data-sim-id="void-tx-no">لا</button></div>`;
    else if (pos.drawer === 'cust_advanced') content = `<div class="sc-drawer-title">بحث عن عملاء</div><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;"><button class="${pos.custSearchScope === 'this_store' ? 'sc-btn-blue' : 'sc-btn-white'}" data-sim-id="cust-scope-this-store">بحث عن هذا المتجر فقط</button><button class="${pos.custSearchScope === 'all_stores' ? 'sc-btn-blue' : 'sc-btn-white'}" data-sim-id="cust-scope-all-stores">بحث عن جميع المتاجر</button></div><div class="sc-drawer-actions"><button class="sc-btn-blue" data-sim-id="cust-advanced-apply">تطبيق</button></div>`;
    else if (pos.drawer === 'refund_payment') {
      const absAmt = Math.abs(calcCartTotals().due).toFixed(2);
      content = `<div class="sc-drawer-title">إرجاع الدفعة</div><div style="display:flex;flex-direction:column;gap:10px;margin:12px 0;"><button class="sc-btn-blue" data-sim-id="refund-cash-option">نقدي (${absAmt})</button><button class="sc-btn-white">شبكة (${absAmt})</button></div>${pos.refundMethodSelected ? `<div class="sc-numpad-display">-${absAmt}</div><button class="sc-btn-blue" style="width:100%" data-sim-id="refund-confirm-enter">↵ تأكيد الاسترداد</button>` : ''}`;
    } else if (pos.drawer === 'new_transfer') {
      content = `
        <div class="sc-drawer-title">أمر تحويل جديد</div>
        <div class="sc-field"><label>تحويل من</label><input class="sc-input" value="معرض 102 درعه - العثيم مول" readonly /></div>
        <div class="sc-field"><label>تحويل إلى</label><button class="${pos.trStorePicked ? 'sc-btn-blue' : 'sc-btn-white'}" style="width:100%" data-sim-id="tr-pick-store">${pos.trStorePicked ? '✓ DT11122102 م 113 أبها' : 'اختيار موقع (م 113 أبها)'}</button></div>
        <div class="sc-field"><label>وضع التسليم</label><button class="${pos.trModeStandard ? 'sc-btn-blue' : 'sc-btn-white'}" style="width:100%" data-sim-id="tr-mode-standard">${pos.trModeStandard ? '✓ Standard' : 'Standard'}</button></div>
        <div class="sc-drawer-actions"><button class="sc-btn-blue" data-sim-id="tr-create-confirm">إنشاء</button></div>
      `;
    }
    return `<div class="sc-drawer-backdrop"><div class="sc-drawer">${content}</div></div>`;
  }

  function renderReceiptModal() {
    if (!pos.receiptModal) return '';
    const r = pos.receiptModal;
    return `<div class="sc-modal-overlay"><div class="sc-receipt-paper"><h4>درعه للعود — DERAAH</h4><div style="text-align:center;font-weight:700;padding:4px;background:#f1f5f9;margin:8px 0;">${r.title}</div>${r.lines.map(([k, v]) => `<div class="sc-receipt-line"><span>${k}</span><strong>${v}</strong></div>`).join('')}<button class="sc-btn-blue" style="width:100%;margin-top:12px" data-sim-id="receipt-close">إغلاق الإيصال</button></div></div>`;
  }

  function renderSalesActionsGrid() {
    if (pos.salesSubmenu === 'qitaf') return `<button class="sc-pos-tile span2" data-sim-id="qitaf-redeem-btn">⭐ سداد مكافأة قطاف</button><button class="sc-pos-tile">مرتجع قطاف</button><button class="sc-pos-tile span2" data-sim-id="submenu-back">↩ رجوع</button>`;
    if (pos.salesSubmenu === 'tamara') return `<button class="sc-pos-tile span2 tamara-brand" data-sim-id="tamara-installment-btn">تقسيط تمارا</button><button class="sc-pos-tile">مرتجع تمارا</button><button class="sc-pos-tile span2" data-sim-id="submenu-back">↩ رجوع</button>`;
    return `<button class="sc-pos-tile" data-sim-id="sales-tile-set-qty">تعيين الكمية</button><button class="sc-pos-tile" data-sim-id="sales-tile-void-line">إلغاء الصنف</button><button class="sc-pos-tile" data-sim-id="sales-tile-coupon">إضافة كوبون</button><button class="sc-pos-tile" data-sim-id="sales-tile-suspend">تعليق فاتورة</button><button class="sc-pos-tile" data-sim-id="sales-tile-recall">استدعاء فاتورة</button><button class="sc-pos-tile" data-sim-id="sales-tile-void-tx">إلغاء فاتورة</button><button class="sc-pos-tile">إرجاع فاتورة</button><button class="sc-pos-tile">توصيل التطبيقات</button><button class="sc-pos-tile">خصم مبلغ</button><button class="sc-pos-tile span2" data-sim-id="sales-tile-cash"><span>💵</span><span>نقدي</span></button><button class="sc-pos-tile">راجحي مكافآت</button><button class="sc-pos-tile span2"><span>💳</span><span>شبكة</span></button><button class="sc-pos-tile" data-sim-id="sales-tile-qitaf">قطاف</button><button class="sc-pos-tile span2" data-sim-id="sales-tile-tamara"><span>🛍️</span><span>تمارا</span></button><button class="sc-pos-tile">شبكة يدوي</button><button class="sc-pos-tile span2"><span>✨</span><span>تابي</span></button><button class="sc-pos-tile" data-sim-id="sales-tile-show-offers">إظهار العروض</button><button class="sc-pos-tile mokafaati">مكافآتي<span style="font-size:8px">MOKAFAATI</span></button><button class="sc-pos-tile">Resal Gift Card</button><button class="sc-pos-tile" data-sim-id="sales-tile-void-payment">إلغاء طريقة السداد</button><button class="sc-pos-tile">آجل دليفريكت</button><button class="sc-pos-tile">Madfu</button><button class="sc-pos-tile">EFT</button>`;
  }

  function renderStoreCommerce() {
    $scWindow.classList.toggle('demo-clickable', mode === 'demo');
    const isFO = pos.screen.startsWith('fo_');
    $winTitleLabel.textContent = isFO ? 'Finance and Operations — DRTR' : 'Store Commerce';

    if (pos.screen === 'fo_signin') { $scRoot.innerHTML = renderFOSignIn(); bindStoreEvents(); return; }
    if (pos.screen === 'fo_home') { $scRoot.innerHTML = renderFOHome(); bindStoreEvents(); return; }
    if (pos.screen === 'fo_onhand') { $scRoot.innerHTML = renderFOOnhand(); bindStoreEvents(); return; }
    if (pos.screen === 'fo_deposits') { $scRoot.innerHTML = renderFODeposits() + renderReceiptModal(); bindStoreEvents(); return; }
    if (pos.screen === 'fo_deposit_edit') { $scRoot.innerHTML = renderFODepositEdit(); bindStoreEvents(); return; }
    if (pos.screen === 'fo_testers') { $scRoot.innerHTML = renderFOTesters(); bindStoreEvents(); return; }
    if (pos.screen === 'fo_testers_edit') { $scRoot.innerHTML = renderFOTestersEdit(); bindStoreEvents(); return; }

    if (pos.screen === 'signin') {
      $scRoot.innerHTML = `<div class="sc-signin-screen">${circuitSvgHTML()}<div class="sc-signin-box" style="z-index:2"><h2>Sign in</h2><div class="sc-signin-store"><strong>Store / Register:</strong><br/>${STORE.storeCode} / ${STORE.storeName}</div><div class="sc-field"><label>Operator ID</label><input type="text" class="sc-input" data-sim-id="signin-operator" value="${pos.signinOperator}" placeholder="11049" /></div><div class="sc-field"><label>Password</label><input type="password" class="sc-input" data-sim-id="signin-password" value="${pos.signinPassword}" placeholder="••••••" /></div><button class="sc-btn-blue" style="width:100%" data-sim-id="signin-submit">Sign in</button></div>${deraahWatermarkHTML()}${renderDrawer()}</div>`;
      bindStoreEvents();
      return;
    }

    let screenHTML = '';
    if (pos.screen === 'home') {
      screenHTML = `<div class="sc-home-wrap"><div class="sc-tile-section"><h3>Tasks</h3><div class="sc-tasks-grid"><button class="sc-tile" data-sim-id="tile-tender-count"><span></span><span class="sc-tile-label">جرد الصندوق</span></button><button class="sc-tile"><span></span><span class="sc-tile-label">تسجيل العهدة</span></button><button class="sc-tile" data-sim-id="tile-close-shift"><span></span><span class="sc-tile-label">إغلاق الوردية</span></button><button class="sc-tile" data-sim-id="tile-reports"><span></span><span class="sc-tile-label">View reports</span></button><button class="sc-tile" data-sim-id="tile-change-password"><span></span><span class="sc-tile-label">تغيير كلمة المرور</span></button><button class="sc-tile" data-sim-id="tile-admin-links"><span></span><span class="sc-tile-label">روابط مهام من الإدارة</span></button><button class="sc-tile" data-sim-id="tile-hardware-station"><span style="font-size:11px">${pos.hardwareEnabled ? '● متصل' : '○ غير مفعل'}</span><span class="sc-tile-label">Select hardware station</span></button><button class="sc-tile" data-sim-id="tile-x-report"><span></span><span class="sc-tile-label">X Report</span></button><button class="sc-tile" data-sim-id="tile-z-report"><span></span><span class="sc-tile-label">Z Report</span></button></div></div><div class="sc-tile-section"><h3>Get Started</h3><div class="sc-getstarted-grid"><button class="sc-tile" data-sim-id="tile-price-check"><span class="sc-tile-icon">🏷️</span><span class="sc-tile-label">التحقق من السعر</span></button><button class="sc-tile" data-sim-id="tile-inventory-lookup"><span class="sc-tile-icon">📦</span><span class="sc-tile-label">بحث المخزون</span></button><button class="sc-tile wide" data-sim-id="tile-transfers"><span class="sc-tile-icon">⇄</span><span class="sc-tile-label">التحويلات الصادرة والواردة</span></button><button class="sc-tile" data-sim-id="tile-journal"><span class="sc-tile-icon">🧾</span><span class="sc-tile-label">الفواتير والحركات</span></button><button class="sc-tile" data-sim-id="tile-reports"><span class="sc-tile-icon">📊</span><span class="sc-tile-label">تقارير</span></button><button class="sc-tile"><span></span><span class="sc-tile-label">Inbound operations</span></button><button class="sc-tile"><span></span><span class="sc-tile-label">Outbound operations</span></button></div></div></div>`;
    } else if (pos.screen === 'declare_start') screenHTML = `<div style="flex:1;display:flex;padding:22px 32px;gap:36px;"><div style="width:320px;">${renderNumpad('start-amount-numpad', 'إدخال المبلغ (SAR)', pos.numpadValue)}</div><div><div style="font-size:13px;color:#64748b;">المبلغ المعلن (العهدة)</div><div style="font-size:44px;font-weight:300;color:var(--ms-blue);">${pos.startAmount} SAR</div></div></div><div class="sc-appbar"><button class="sc-appbar-btn" data-sim-id="declare-start-save"><span class="ico">💾</span><span>حفظ</span></button></div>`;
    else if (pos.screen === 'tender_count') screenHTML = `<div style="flex:1;padding:24px 34px;"><h3 style="font-size:20px;margin-bottom:10px;">جرد الصندوق</h3><p style="color:#475569">اضغط حفظ في الشريط السفلي ثم قم بإغلاق الوردية.</p></div><div class="sc-appbar"><button class="sc-appbar-btn" data-sim-id="tender-count-save"><span class="ico">💾</span><span>حفظ</span></button></div>`;
    else if (pos.screen === 'change_password') screenHTML = `<div style="flex:1;padding:26px 36px;max-width:460px;"><h3 style="font-size:22px;font-weight:300;margin-bottom:18px;">تغيير كلمة المرور</h3><div class="sc-field"><label>كلمة مرور قديمة</label><input type="password" class="sc-input" data-sim-id="pwd-old" value="${pos.pwdOld}" /></div><div class="sc-field"><label>كلمة مرور جديدة</label><input type="password" class="sc-input" data-sim-id="pwd-new" value="${pos.pwdNew}" /></div><div class="sc-field"><label>تأكيد كلمة المرور الجديدة</label><input type="password" class="sc-input" data-sim-id="pwd-confirm" value="${pos.pwdConfirm}" /></div><button class="sc-btn-blue" data-sim-id="pwd-submit">موافق</button></div>`;
    else if (pos.screen === 'price_check' || pos.screen === 'inventory_lookup') {
      const p = pos.lookupResultProduct; const isInv = pos.screen === 'inventory_lookup';
      screenHTML = `<div style="flex:1;display:flex;padding:24px 32px;gap:32px;"><div style="flex:1;">${p ? `<div style="background:#fff;border:1px solid #cbd5e1;padding:22px;max-width:500px;"><div style="font-size:12px;color:#64748b">${p.sku}</div><h3 style="font-size:22px;margin:6px 0 12px">${p.name}</h3>${isInv ? `<div style="font-size:28px;color:#dc2626;font-weight:700">الكمية الحالية في المتجر: ${p.stock} pcs</div>` : `<div style="font-size:40px;color:var(--ms-blue);font-weight:700">${p.price.toFixed(2)} SAR</div>`}</div>` : `<div style="color:#64748b;padding-top:32px">أدخل كود الصنف في لوحة البحث</div>`}</div>${!p ? `<div style="width:310px;background:#fff;border:1px solid #cbd5e1;padding:16px;"><div style="font-size:17px;margin-bottom:10px">بحث عن منتجات</div>${renderNumpad('lookup-numpad', 'إدخال المنتج', pos.numpadValue)}</div>` : ''}</div>`;
    } else if (pos.screen === 'product_search_results') screenHTML = `<div style="flex:1;padding:14px 20px;overflow:auto;"><table class="sc-table"><thead><tr><th>رقم المنتج</th><th>اسم المنتج</th><th>السعر الأصلي</th><th>السعر الحالي</th></tr></thead><tbody>${PRODUCTS.map(p => `<tr class="${pos.selectedProductSku === p.sku ? 'selected' : ''}" data-sim-id="product-row-${p.sku}"><td>${p.sku}</td><td><strong>${p.name}</strong></td><td>${p.origPrice.toFixed(2)}</td><td><strong>${p.price.toFixed(2)}</strong></td></tr>`).join('')}</tbody></table></div><div class="sc-appbar">${pos.searchContext === 'sales' ? `<button class="sc-appbar-btn" data-sim-id="search-add-to-sale-btn"><span class="ico">➕</span><span>إضافة إلى البيع</span></button>` : `<button class="sc-appbar-btn" data-sim-id="search-select-btn"><span class="ico">✔</span><span>تحديد</span></button>`}</div>`;
    else if (pos.screen === 'journal') {
      const inv = JOURNAL_INVOICES.find(j => j.receipt === pos.journalSelectedReceipt) || JOURNAL_INVOICES[0];
      screenHTML = `<div style="flex:1;display:flex;flex-direction:column;padding:10px 18px;gap:10px;overflow:hidden;"><table class="sc-table"><thead><tr><th>تاريخ</th><th>السجل</th><th>النوع</th><th>الإيصال</th><th>الإجمالي</th></tr></thead><tbody>${JOURNAL_INVOICES.map(j => `<tr class="${j.receipt === inv.receipt ? 'selected' : ''}" data-sim-id="journal-row-${j.receipt}"><td>${j.date}</td><td>${j.register}</td><td>${j.type}</td><td><strong>${j.receipt}</strong></td><td><strong>${j.total.toFixed(2)}</strong></td></tr>`).join('')}</tbody></table><div class="sc-tabs"><button class="sc-tab ${pos.journalTab === 'lines' ? 'active' : ''}" data-sim-id="journal-tab-lines">البنود</button><button class="sc-tab ${pos.journalTab === 'payments' ? 'active' : ''}" data-sim-id="journal-tab-payments">المدفوعات</button></div><table class="sc-table">${pos.journalTab === 'lines' ? `<tbody>${inv.items.map(it => `<tr><td>${it.sku}</td><td>${it.name}</td><td>${it.qty}</td><td>${(it.price * it.qty).toFixed(2)}</td></tr>`).join('')}</tbody>` : `<tbody>${inv.payments.map(p => `<tr><td><strong>${p.method}</strong></td><td>${p.currency}</td><td><strong>${p.amount.toFixed(2)}</strong></td></tr>`).join('')}</tbody>`}</table></div><div class="sc-appbar"><button class="sc-appbar-btn" data-sim-id="journal-return-btn"><span class="ico">↩️</span><span>إرجاع</span></button><button class="sc-appbar-btn" data-sim-id="journal-print-btn"><span class="ico">🖨️</span><span>طباعة إيصال</span></button></div>`;
    } else if (pos.screen === 'reports') screenHTML = `<div style="flex:1;overflow:auto;"><div class="sc-reports-grid">${REPORTS_LIST.map(r => `<button class="sc-report-tile" data-sim-id="${r.id}"><span>📊</span><span>${r.title}</span></button>`).join('')}</div></div>${pos.reportModal ? `<div class="sc-modal-overlay"><div style="width:560px;background:#fff;border-radius:6px;padding:20px;"><h3 style="margin-bottom:12px;">📊 ${pos.reportModal.title}</h3><table class="sc-table"><thead><tr>${pos.reportModal.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${pos.reportModal.rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table><div style="margin-top:14px;text-align:left"><button class="sc-btn-blue" data-sim-id="report-modal-close">إغلاق</button></div></div></div>` : ''}`;
    else if (pos.screen === 'sales') {
      const t = calcCartTotals(); const dueFmt = t.due < 0 ? `(${Math.abs(t.due).toFixed(2)})` : t.due.toFixed(2);
      screenHTML = `<div class="sc-sales-layout"><div class="sc-sales-actions">${renderSalesActionsGrid()}</div><div class="sc-sales-main"><div class="sc-tabs"><button class="sc-tab ${pos.salesTab === 'lines' ? 'active' : ''}" data-sim-id="sales-tab-lines">البنود</button><button class="sc-tab ${pos.salesTab === 'payments' ? 'active' : ''}" data-sim-id="sales-tab-payments">المدفوعات (${pos.payments.filter(p => !p.voided).length})</button></div><div class="sc-table-wrap">${pos.salesTab === 'lines' ? (pos.cart.length === 0 ? `<div class="sc-empty-cart"><div>إضافة منتجات إلى هذه الحركة</div></div>` : `<table class="sc-table"><thead><tr><th>صنف</th><th>الكمية</th><th>السعر الأصلي</th><th>مبلغ الضريبة</th><th>الإجمالي</th></tr></thead><tbody>${pos.cart.map((item, idx) => { const lt = +(item.price * item.qty).toFixed(2); const lv = +(lt - lt / 1.15).toFixed(2); const exp = pos.expandedCartIdx === idx; return `<tr class="${pos.selectedCartIdx === idx ? 'selected' : ''} ${item.voided ? 'voided' : ''}" data-sim-id="cart-row-${idx}"><td><button class="sc-expand-btn" data-sim-id="cart-expand-${idx}">${exp ? '⌄' : '‹'}</button><strong>${item.name}</strong></td><td>${item.qty}</td><td>${item.origPrice.toFixed(2)}</td><td>${lv.toFixed(2)}</td><td><strong>${lt < 0 ? `(${Math.abs(lt).toFixed(2)})` : lt.toFixed(2)}</strong></td></tr>${exp ? `<tr class="sc-discount-subrow"><td colspan="5">🏷️ تخفيضات 30%-75% (50.00%) ${pos.couponApplied ? `+ كوبون ${pos.couponApplied}` : ''}</td></tr>` : ''}`; }).join('')}</tbody></table>`) : `<table class="sc-table"><thead><tr><th>طريقة الدفع</th><th>العملة</th><th>المبلغ</th></tr></thead><tbody>${pos.payments.map((p, idx) => `<tr class="${pos.selectedPaymentIdx === idx ? 'selected' : ''} ${p.voided ? 'voided' : ''}" data-sim-id="payment-row-${idx}"><td><strong>${p.method}</strong></td><td>SAR</td><td><strong>${p.amount.toFixed(2)}</strong></td></tr>`).join('')}</tbody></table>`}</div><div class="sc-sales-footer"><div><div class="sc-totals-grid"><span class="lbl">الإجمالي الفرعي</span><span class="val">${t.subtotal.toFixed(2)}</span><span class="lbl">البنود</span><span class="val">${t.linesCount}</span><span class="lbl">الضريبة</span><span class="val">${t.vat.toFixed(2)}</span><span class="lbl">الخصومات</span><span class="val">${t.totalDiscount.toFixed(2)}</span></div><div class="sc-due-row"><span style="font-size:13px;color:#475569;font-weight:600">المبلغ المستحق</span><button class="sc-due-btn" data-sim-id="sales-amount-due-btn">${dueFmt}</button></div></div><div class="sc-customer-card">${pos.customer ? `<div class="sc-cust-name">👤 ${pos.customer.name}</div><div class="sc-cust-id">${pos.customer.id} • ${pos.customer.phone}</div>` : `<div style="font-size:12px;color:#475569">إضافة عميل</div>`}</div></div></div></div>`;
    } else if (pos.screen === 'cash_payment') { const t = calcCartTotals(); screenHTML = `<div style="flex:1;display:flex;padding:26px 36px;gap:48px;justify-content:center;"><div><div style="font-size:14px;color:#64748b;">المبلغ المستحق</div><div style="font-size:44px;color:var(--ms-blue);">${t.due.toFixed(2)}</div></div><div style="width:330px;">${renderNumpad('cash-numpad', 'مبلغ الدفع (SAR)', pos.numpadValue || t.due.toFixed(2))}</div></div>`; }
    else if (pos.screen === 'customer_search') screenHTML = `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;"><div>${pos.custSearchedAllStores ? 'لم يتم العثور على العميل في جميع المتاجر' : 'لم يتم العثور على أي شيء لعرضه هنا'}</div><button class="sc-btn-blue" data-sim-id="cust-create-new-btn">إنشاء عميل جديد</button></div><div class="sc-appbar"><button class="sc-appbar-btn" data-sim-id="cust-advanced-search-btn"><span class="ico">🔍</span><span>بحث متقدم</span></button></div>`;
    else if (pos.screen === 'customer_create') screenHTML = `<div style="flex:1;padding:22px 34px;max-width:500px;"><h3 style="margin-bottom:14px;">عميل جديد</h3><div class="sc-field"><label>نوع العميل *</label><div style="display:flex;gap:8px;"><button class="${pos.custType === 'المؤسسة' ? 'sc-btn-blue' : 'sc-btn-white'}" style="flex:1" data-sim-id="cust-type-org">المؤسسة</button><button class="${pos.custType === 'الشخص' ? 'sc-btn-blue' : 'sc-btn-white'}" style="flex:1" data-sim-id="cust-type-person">الشخص</button></div></div><div class="sc-field"><label>الاسم الأول *</label><input type="text" class="sc-input" data-sim-id="cust-first-name" value="${pos.custFirstName}" /></div><div class="sc-field"><label>رقم الهاتف *</label><input type="text" class="sc-input" value="${pos.custPhone}" readonly /></div></div><div class="sc-appbar"><button class="sc-appbar-btn" data-sim-id="cust-save-add-btn"><span class="ico">💾</span><span>حفظ وإضافة</span></button></div>`;
    else if (pos.screen === 'recall_suspended') screenHTML = `<div style="flex:1;padding:16px 22px;"><h3 style="margin-bottom:12px;">الحركات المعلقة</h3><table class="sc-table"><thead><tr><th></th><th>الإيصال</th><th>العميل</th><th>الإجمالي</th></tr></thead><tbody>${pos.suspendedList.map((s, idx) => `<tr class="${pos.suspendedSelected ? 'selected' : ''}" data-sim-id="suspended-row-${idx}"><td><input type="checkbox" ${pos.suspendedSelected ? 'checked' : ''} style="pointer-events:none"/></td><td><strong>${s.receipt}</strong></td><td>${s.customerName}</td><td>${s.total.toFixed(2)}</td></tr>`).join('')}</tbody></table></div><div class="sc-appbar"><button class="sc-appbar-btn" data-sim-id="recall-restore-btn"><span class="ico">↩️</span><span>استرداد</span></button></div>`;
    else if (pos.screen === 'all_discounts') screenHTML = `<div style="flex:1;padding:18px 24px;"><h3 style="margin-bottom:12px;">ترقية — كافة الخصومات</h3><table class="sc-table"><thead><tr><th>الاسم</th><th>النوع</th><th>الانتهاء</th></tr></thead><tbody><tr><td>اشتري حبة واحصل على حبتين مجاناً</td><td>أقل تكلفة</td><td>07/29/2026</td></tr><tr class="selected"><td>تخفيضات من 30% إلى 75% على جميع الأصناف</td><td>الخصم</td><td>12/31/2154</td></tr></tbody></table></div>`;
    else if (pos.screen === 'return_items') screenHTML = `<div style="flex:1;padding:16px 24px;"><h3 style="margin-bottom:10px;">المنتجات القابلة للإرجاع</h3><table class="sc-table"><thead><tr><th>تحديد</th><th>الصنف</th><th>السعر</th></tr></thead><tbody>${pos.returnSourceInvoice.items.map((it, idx) => `<tr class="${pos.returnCheckedIndices.has(idx) ? 'selected' : ''}" data-sim-id="return-item-${idx}"><td><input type="checkbox" ${pos.returnCheckedIndices.has(idx) ? 'checked' : ''} style="pointer-events:none"/></td><td><strong>${it.name}</strong></td><td>${it.price.toFixed(2)}</td></tr>`).join('')}</tbody></table></div><div class="sc-appbar"><button class="sc-appbar-btn" data-sim-id="return-select-all-btn"><span class="ico">☑️</span><span>تحديد الكل</span></button><button class="sc-appbar-btn" data-sim-id="return-confirm-items-btn"><span class="ico">↩️</span><span>إرجاع</span></button></div>`;
    else if (pos.screen === 'transfers_list') screenHTML = renderTransfersList();
    else if (pos.screen === 'transfer_lines') screenHTML = renderTransferLines();

    $scRoot.innerHTML = `${renderTopBar()}<div class="sc-body">${circuitSvgHTML()}${renderRightRail()}<div class="sc-canvas">${screenHTML}</div>${pos.screen === 'home' || pos.screen === 'sales' ? deraahWatermarkHTML() : ''}${renderDrawer()}${renderReceiptModal()}</div>`;
    bindStoreEvents();
  }

  // ==================== ALL ACTIONS (PART 1 + ADVANCED SYSTEM PART 2) ====================
  function executePosAction(simId, valueOverride) {
    switch (simId) {
      // Part 1 Store Commerce
      case 'signin-operator': if (valueOverride !== undefined) pos.signinOperator = valueOverride; return;
      case 'signin-password': if (valueOverride !== undefined) pos.signinPassword = valueOverride; return;
      case 'signin-submit': pos.drawer = 'shift_not_open'; break;
      case 'drawer-open-new-shift': pos.drawer = null; pos.numpadValue = ''; pos.startAmount = '0.00'; pos.screen = 'declare_start'; break;
      case 'start-amount-numpad': pos.startAmount = Number(valueOverride || pos.numpadValue || 400).toFixed(2); pos.numpadValue = ''; break;
      case 'declare-start-save': pos.shiftOpen = true; pos.screen = 'home'; pos.receiptModal = { title: 'إيصال العهدة', lines: [['مبلغ البدء', `${pos.startAmount} SAR`], ['الحالة', 'الوردية مفتوحة ✓']] }; break;
      case 'tile-tender-count': pos.screen = 'tender_count'; break;
      case 'tender-count-save': pos.screen = 'home'; break;
      case 'tile-close-shift': pos.shiftOpen = false; pos.receiptModal = { title: 'Z REPORT — إغلاق الوردية', lines: [['الإجمالي', '8,240.00 SAR'], ['الحالة', 'مغلقة ✓']] }; break;
      case 'tile-x-report': pos.receiptModal = { title: 'X REPORT — الوردية الحالية', lines: [['نقدي', '1,340.00 SAR'], ['شبكة', '2,890.00 SAR'], ['الإجمالي', '4,230.00 SAR']] }; break;
      case 'tile-z-report': pos.receiptModal = { title: 'Z REPORT — آخر وردية مغلقة', lines: [['نقدي', '3,120.00 SAR'], ['شبكة', '6,480.00 SAR'], ['الصافي', '9,600.00 SAR']] }; break;
      case 'receipt-close': pos.receiptModal = null; break;
      case 'tile-change-password': pos.screen = 'change_password'; break;
      case 'pwd-old': if (valueOverride !== undefined) pos.pwdOld = valueOverride; return;
      case 'pwd-new': if (valueOverride !== undefined) pos.pwdNew = valueOverride; return;
      case 'pwd-confirm': if (valueOverride !== undefined) pos.pwdConfirm = valueOverride; return;
      case 'pwd-submit': pos.screen = 'home'; break;
      case 'tile-hardware-station': pos.drawer = 'hardware_station'; break;
      case 'hw-manage-btn': pos.drawer = 'hardware_manage'; break;
      case 'hw-toggle': pos.hardwareEnabled = !pos.hardwareEnabled; break;
      case 'hw-ok-btn': case 'drawer-close': pos.drawer = null; break;
      case 'tile-price-check': pos.searchContext = 'price_check'; pos.lookupResultProduct = null; pos.numpadValue = ''; pos.screen = 'price_check'; break;
      case 'tile-inventory-lookup': pos.searchContext = 'inventory_lookup'; pos.lookupResultProduct = null; pos.numpadValue = ''; pos.screen = 'inventory_lookup'; break;
      case 'lookup-numpad': pos.selectedProductSku = null; pos.numpadValue = ''; pos.screen = 'product_search_results'; break;
      case 'search-select-btn': pos.lookupResultProduct = PRODUCTS.find(p => p.sku === pos.selectedProductSku) || PRODUCTS[0]; pos.screen = pos.searchContext === 'inventory_lookup' ? 'inventory_lookup' : 'price_check'; break;
      case 'nav-home': pos.navOpen = false; pos.drawer = null; pos.screen = 'home'; break;
      case 'nav-hamburger': pos.navOpen = !pos.navOpen; break;
      case 'nav-sales-transaction': case 'rail-sales': pos.navOpen = false; pos.searchContext = 'sales'; pos.screen = 'sales'; break;
      case 'topbar-search-input': if (valueOverride !== undefined) pos.searchQuery = valueOverride; pos.searchDropdownOpen = pos.searchQuery.trim().length > 0; break;
      case 'search-dropdown-products': pos.searchDropdownOpen = false; pos.searchContext = 'sales'; pos.selectedProductSku = null; pos.screen = 'product_search_results'; break;
      case 'search-dropdown-customers': pos.searchDropdownOpen = false; pos.custSearchedAllStores = false; pos.screen = 'customer_search'; break;
      case 'search-add-to-sale-btn': { const prod = PRODUCTS.find(p => p.sku === pos.selectedProductSku) || PRODUCTS[1]; pos.cart.push({ sku: prod.sku, name: prod.name, qty: 1, origPrice: prod.origPrice, price: prod.price, voided: false }); pos.selectedCartIdx = pos.cart.length - 1; pos.drawer = 'select_salesman'; break; }
      case 'salesman-3535': pos.salesman = 'محمد إبراهيم عبدالفتاح 3535'; break;
      case 'salesman-go-tx': pos.drawer = null; pos.screen = 'sales'; break;
      case 'sales-tile-set-qty': pos.numpadValue = ''; pos.drawer = 'change_qty'; break;
      case 'qty-numpad': { const q = Math.max(1, parseInt(valueOverride || pos.numpadValue || '2', 10)); if (pos.cart[pos.selectedCartIdx]) pos.cart[pos.selectedCartIdx].qty = q; pos.drawer = null; pos.numpadValue = ''; break; }
      case 'cust-advanced-search-btn': pos.drawer = 'cust_advanced'; break;
      case 'cust-scope-all-stores': pos.custSearchScope = 'all_stores'; break;
      case 'cust-scope-this-store': pos.custSearchScope = 'this_store'; break;
      case 'cust-advanced-apply': pos.custSearchedAllStores = pos.custSearchScope === 'all_stores'; pos.drawer = null; break;
      case 'cust-create-new-btn': pos.custType = 'المؤسسة'; pos.custFirstName = ''; pos.screen = 'customer_create'; break;
      case 'cust-type-person': pos.custType = 'الشخص'; break;
      case 'cust-first-name': if (valueOverride !== undefined) pos.custFirstName = valueOverride; return;
      case 'cust-save-add-btn': pos.customer = { id: 'CU0105388225', name: pos.custFirstName || 'أحمد', phone: pos.custPhone }; pos.screen = 'sales'; break;
      case 'sales-tile-void-line': if (pos.cart[pos.selectedCartIdx]) pos.cart[pos.selectedCartIdx].voided = !pos.cart[pos.selectedCartIdx].voided; break;
      case 'sales-tile-coupon': pos.numpadValue = ''; pos.drawer = 'add_coupon'; break;
      case 'coupon-numpad': pos.couponApplied = valueOverride || pos.numpadValue || '5020'; pos.drawer = null; pos.numpadValue = ''; break;
      case 'sales-tile-show-offers': pos.screen = 'all_discounts'; break;
      case 'sales-tab-lines': pos.salesTab = 'lines'; break;
      case 'sales-tab-payments': pos.salesTab = 'payments'; break;
      case 'sales-tile-cash': pos.numpadValue = ''; pos.screen = 'cash_payment'; break;
      case 'cash-numpad': { const amt = parseFloat(valueOverride || pos.numpadValue || calcCartTotals().due); pos.payments.push({ method: 'نقدي', amount: amt, voided: false }); pos.salesTab = 'payments'; pos.selectedPaymentIdx = pos.payments.length - 1; pos.numpadValue = ''; pos.screen = 'sales'; if (calcCartTotals().due <= 0.01) pos.drawer = 'loyalty_program'; break; }
      case 'sales-tile-void-payment': if (pos.selectedPaymentIdx !== null && pos.payments[pos.selectedPaymentIdx]) pos.payments[pos.selectedPaymentIdx].voided = true; break;
      case 'loyalty-mokafaati': case 'loyalty-none': case 'loyalty-qitaf': pos.drawer = null; pos.receiptModal = { title: 'تم إصدار الفاتورة بنجاح', lines: [['الولاء', 'Mokafaati ✓'], ['المدفوع', `${calcCartTotals().finalTotal.toFixed(2)} SAR`]] }; break;
      case 'sales-tile-qitaf': pos.salesSubmenu = 'qitaf'; break;
      case 'qitaf-redeem-btn': pos.drawer = 'qitaf_phone'; break;
      case 'qitaf-customer-phone': pos.numpadValue = ''; pos.drawer = 'qitaf_otp'; break;
      case 'qitaf-otp-numpad': pos.numpadValue = ''; pos.drawer = 'qitaf_amount'; break;
      case 'qitaf-amount-numpad': pos.qitafAmount = parseFloat(valueOverride || pos.numpadValue || '10'); pos.numpadValue = ''; pos.drawer = 'qitaf_order'; break;
      case 'qitaf-pay-confirm': pos.payments.push({ method: 'قطاف', amount: pos.qitafAmount || 10, voided: false }); pos.salesTab = 'payments'; pos.drawer = null; pos.salesSubmenu = null; break;
      case 'sales-tile-tamara': pos.salesSubmenu = 'tamara'; break;
      case 'tamara-installment-btn': pos.drawer = 'tamara_phone'; break;
      case 'tamara-customer-phone': pos.drawer = 'tamara_order'; break;
      case 'tamara-pay-btn': pos.drawer = pos.tamaraCustomerReady ? null : 'tamara_pending_error'; break;
      case 'tamara-error-ok': pos.drawer = null; pos.salesSubmenu = null; break;
      case 'sales-tile-suspend': pos.cart = []; pos.customer = null; pos.payments = []; pos.tamaraCustomerReady = true; break;
      case 'sales-tile-recall': pos.suspendedSelected = false; pos.screen = 'recall_suspended'; break;
      case 'suspended-row-0': pos.suspendedSelected = true; break;
      case 'recall-restore-btn': { const s = pos.suspendedList[0]; pos.cart = JSON.parse(JSON.stringify(s.cart)); pos.customer = JSON.parse(JSON.stringify(s.customer)); pos.screen = 'sales'; break; }
      case 'sales-tile-void-tx': pos.drawer = 'void_tx_confirm'; break;
      case 'void-tx-yes': pos.cart = []; pos.payments = []; pos.customer = null; pos.drawer = null; break;
      case 'void-tx-no': pos.drawer = null; break;
      case 'submenu-back': pos.salesSubmenu = null; break;
      case 'tile-journal': pos.journalTab = 'lines'; pos.screen = 'journal'; break;
      case 'journal-tab-lines': pos.journalTab = 'lines'; break;
      case 'journal-tab-payments': pos.journalTab = 'payments'; break;
      case 'journal-print-btn': pos.receiptModal = { title: 'طباعة نسخة إيصال', lines: [['الإيصال', pos.journalSelectedReceipt], ['الحالة', 'تمت الطباعة ✓']] }; break;
      case 'journal-return-btn': pos.returnSourceInvoice = JOURNAL_INVOICES.find(j => j.receipt === pos.journalSelectedReceipt) || JOURNAL_INVOICES[1]; pos.returnCheckedIndices = new Set(); pos.screen = 'return_items'; break;
      case 'return-select-all-btn': pos.returnSourceInvoice.items.forEach((_, idx) => pos.returnCheckedIndices.add(idx)); break;
      case 'return-confirm-items-btn': { const chosen = pos.returnSourceInvoice.items.filter((_, idx) => pos.returnCheckedIndices.has(idx)); const list = chosen.length ? chosen : [pos.returnSourceInvoice.items[pos.returnSourceInvoice.items.length - 1]]; pos.cart = list.map(it => ({ ...it, qty: -1, voided: false })); pos.customer = pos.returnSourceInvoice.customer; pos.payments = []; pos.salesTab = 'lines'; pos.screen = 'sales'; break; }
      case 'sales-amount-due-btn': if (calcCartTotals().due < 0) { pos.refundMethodSelected = null; pos.drawer = 'refund_payment'; } break;
      case 'refund-cash-option': pos.refundMethodSelected = 'نقدي'; break;
      case 'refund-confirm-enter': pos.drawer = null; pos.receiptModal = { title: 'إيصال مرتجع — تم الاسترداد', lines: [['طريقة الاسترداد', 'نقدي'], ['المبلغ المسترد', '-149.00 SAR ✓']] }; break;
      case 'tile-reports': pos.reportModal = null; pos.screen = 'reports'; break;
      case 'report-modal-close': pos.reportModal = null; break;

      // Part 2 — Advanced System (Finance & Operations + Transfers)
      case 'tile-admin-links': pos.foLoginStep = 'email'; pos.screen = 'fo_signin'; break;
      case 'fo-login-email': if (valueOverride !== undefined) pos.foEmail = valueOverride; return;
      case 'fo-login-next': pos.foLoginStep = 'pass'; break;
      case 'fo-login-pass': if (valueOverride !== undefined) pos.foPass = valueOverride; return;
      case 'fo-login-submit': pos.screen = 'fo_home'; break;
      case 'fo-star-deposits': pos.foStarDeposits = true; break;
      case 'fo-star-onhand': pos.foStarOnhand = true; break;
      case 'fo-star-testers': pos.foStarTesters = true; break;
      case 'fo-fav-onhand': pos.screen = 'fo_onhand'; break;
      case 'fo-fav-deposits': pos.screen = 'fo_deposits'; break;
      case 'fo-fav-testers': pos.screen = 'fo_testers'; break;
      case 'onhand-col-name': pos.onhandFilterOpen = true; break;
      case 'onhand-filter-input': if (valueOverride !== undefined) pos.onhandFilterText = valueOverride; return;
      case 'onhand-filter-apply': pos.onhandAppliedFilter = pos.onhandFilterText || 'تيستر'; pos.onhandFilterOpen = false; break;
      case 'onhand-col-uprice': pos.onhandAppliedFilter = ''; pos.onhandSorted = true; break;
      case 'onhand-excel-btn': pos.onhandExcelOpen = true; break;
      case 'onhand-excel-download': pos.onhandExcelOpen = false; break;

      case 'tile-transfers': pos.screen = 'transfers_list'; break;
      case 'tr-new-btn': pos.trStorePicked = false; pos.trModeStandard = false; pos.drawer = 'new_transfer'; break;
      case 'tr-pick-store': pos.trStorePicked = true; break;
      case 'tr-mode-standard': pos.trModeStandard = true; break;
      case 'tr-create-confirm': pos.drawer = null; pos.trItemsAdded = false; pos.trStatus = 'Draft'; pos.screen = 'transfer_lines'; break;
      case 'tr-add-item-btn': pos.trItemsAdded = true; break;
      case 'tr-save-btn': pos.trStatus = 'Created'; break;
      case 'tr-ship-all-btn': pos.trStatus = 'Shipped'; break;

      case 'fo-dep-row-current': pos.foDepSelected = true; break;
      case 'fo-btn-transfer-from': pos.foSubModal = 'transfer_from'; break;
      case 'fo-tr-row-1271487': pos.foTrSelected = true; break;
      case 'fo-btn-print-transfer': pos.foSubModal = null; pos.receiptModal = { title: 'طباعة طلب التحويل DRTR-1271487', lines: [['من معرض', '102 العثيم مول'], ['إلى معرض', '113 أبها'], ['الحالة', 'تم إرسالها للطابعة ✓']] }; break;
      case 'fo-btn-sales-daily': pos.foSubModal = 'sales_daily'; break;
      case 'fo-btn-sales-store': pos.foSubModal = 'sales_store'; break;
      case 'fo-btn-tamara-tx': pos.foSubModal = 'tamara_tx'; break;
      case 'fo-submodal-close': pos.foSubModal = null; break;

      case 'fo-dep-edit-btn': pos.screen = 'fo_deposit_edit'; break;
      case 'fo-line-new-btn': pos.foNewLine = { empId: '43213', type: 'الحساب البنك', bank: 'RJH-003 الراجحي', amount: '', extra: '' }; break;
      case 'fo-line-empid': if (pos.foNewLine && valueOverride !== undefined) pos.foNewLine.empId = valueOverride; return;
      case 'fo-line-type-bank': if (pos.foNewLine) { pos.foNewLine.type = 'الحساب البنك'; pos.foNewLine.bank = 'RJH-003 الراجحي'; } break;
      case 'fo-line-type-settlement': if (pos.foNewLine) { pos.foNewLine.type = 'شبكات تحت التسوية'; pos.foNewLine.bank = 'ST11-009 تسوية شبكة'; } break;
      case 'fo-line-amount': if (pos.foNewLine && valueOverride !== undefined) pos.foNewLine.amount = valueOverride; return;
      case 'fo-line-extra': if (pos.foNewLine && valueOverride !== undefined) pos.foNewLine.extra = valueOverride; return;
      case 'fo-line-approve-btn':
        if (pos.foNewLine) {
          const amtNum = parseFloat(pos.foNewLine.amount) || 100;
          pos.foRemainingUndeposited = Math.max(0, +(pos.foRemainingUndeposited - amtNum).toFixed(2));
          pos.foDepositLines.push({
            date: '9/15/2025', empId: pos.foNewLine.empId || '43213', name: 'نوال العنزي',
            type: pos.foNewLine.type, bank: pos.foNewLine.bank,
            amount: amtNum.toFixed(2), extra: (parseFloat(pos.foNewLine.extra) || 0).toFixed(2),
            status: 'تم إرساله'
          });
          pos.foNewLine = null;
        }
        break;

      case 'fo-tester-row-current': pos.foTesterSelected = true; break;
      case 'fo-tester-edit-btn': pos.screen = 'fo_testers_edit'; break;
      case 'fo-tester-new-line': pos.foTesterNewLine = { barcode: '', name: '', reqQty: '' }; break;
      case 'fo-tester-pick-barcode': if (pos.foTesterNewLine) { pos.foTesterNewLine.barcode = '11011005058'; pos.foTesterNewLine.name = 'تيستر عطر لينك أسود رجالي 100 مل'; } break;
      case 'fo-tester-req-qty': if (pos.foTesterNewLine && valueOverride !== undefined) pos.foTesterNewLine.reqQty = valueOverride; return;
      case 'fo-tester-select-all':
        if (pos.foTesterNewLine) {
          pos.foTesterLines.unshift({ barcode: pos.foTesterNewLine.barcode || '11011005058', name: pos.foTesterNewLine.name || 'تيستر عطر لينك أسود رجالي 100 مل', onhand: '4.00', reqQty: pos.foTesterNewLine.reqQty || '1', status: 'غير مرسل', checked: true });
          pos.foTesterNewLine = null;
        }
        pos.foTesterAllChecked = true;
        pos.foTesterLines.forEach(l => l.checked = true);
        break;
      case 'fo-tester-approve-btn':
        pos.foTesterLines.forEach(l => l.status = 'تم إرساله');
        break;
      case 'fo-tester-check-workflow':
        pos.foTesterWorkflowChecked = true;
        break;

      default:
        if (simId.startsWith('product-row-')) pos.selectedProductSku = simId.replace('product-row-', '');
        else if (simId.startsWith('journal-row-')) pos.journalSelectedReceipt = simId.replace('journal-row-', '');
        else if (simId.startsWith('report-')) pos.reportModal = REPORTS_LIST.find(r => r.id === simId) || null;
        else if (simId.startsWith('cart-row-')) pos.selectedCartIdx = parseInt(simId.replace('cart-row-', ''), 10);
        else if (simId.startsWith('cart-expand-')) { const i = parseInt(simId.replace('cart-expand-', ''), 10); pos.expandedCartIdx = pos.expandedCartIdx === i ? null : i; }
        else if (simId.startsWith('payment-row-')) pos.selectedPaymentIdx = parseInt(simId.replace('payment-row-', ''), 10);
        else if (simId.startsWith('return-item-')) { const i = parseInt(simId.replace('return-item-', ''), 10); if (pos.returnCheckedIndices.has(i)) pos.returnCheckedIndices.delete(i); else pos.returnCheckedIndices.add(i); }
    }
    renderStoreCommerce();
  }

  let toastTimer = null;
  function showToast(msg, isError) {
    clearTimeout(toastTimer);
    $practiceToast.textContent = msg;
    $practiceToast.className = `practice-toast ${isError ? 'error' : 'ok'}`;
    $practiceToast.style.display = 'block';
    toastTimer = setTimeout(() => { $practiceToast.style.display = 'none'; }, 1900);
  }

  function getCurrentInputValue(targetId) {
    const inp = $scRoot.querySelector(`input[data-sim-id="${targetId}"]`);
    if (inp) return inp.value.trim();
    return '';
  }

  function handleUserAction(simId, valueOverride) {
    if (mode === 'demo') return;
    if (mode !== 'practice') { executePosAction(simId, valueOverride); return; }

    // Smart flexible typing auto-advance: any non-empty input accepted!
    while (currentLesson.steps[stepIndex] && currentLesson.steps[stepIndex].action === 'type' && simId !== currentLesson.steps[stepIndex].target) {
      const filled = getCurrentInputValue(currentLesson.steps[stepIndex].target);
      if (filled.length > 0) {
        executePosAction(currentLesson.steps[stepIndex].target, filled);
        stepIndex++;
        renderPlayerStepsBar();
      } else {
        break;
      }
    }

    const expected = currentLesson.steps[stepIndex];
    if (!expected) return;

    if (simId === expected.target) {
      if (expected.action === 'type') {
        const got = String(valueOverride ?? getCurrentInputValue(simId)).trim();
        if (got.length > 0) { executePosAction(simId, got); advancePracticeStep(); }
        else { mistakes++; playChime(false); showToast(expected.hint, true); }
      } else if (expected.action === 'numpad') {
        const got = String(valueOverride ?? '').trim();
        const num = Number(got);
        if (got.length > 0 && !Number.isNaN(num) && num > 0) {
          let eff = got;
          if (currentLesson.id === '12-cash-split-void-payment' && expected.id === 's2' && num >= calcCartTotals().due) eff = String(Math.max(1, Math.floor(calcCartTotals().due - 10)));
          if (currentLesson.id === '12-cash-split-void-payment' && expected.id === 's6' && num < calcCartTotals().due) eff = String(calcCartTotals().due);
          executePosAction(simId, eff);
          advancePracticeStep();
        } else { mistakes++; playChime(false); showToast(expected.hint, true); }
      } else {
        executePosAction(simId, valueOverride);
        advancePracticeStep();
      }
    } else {
      mistakes++;
      playChime(false);
      const clickedEl = $scRoot.querySelector(`[data-sim-id="${simId}"]`);
      if (clickedEl) { clickedEl.classList.add('sim-wrong-shake'); setTimeout(() => clickedEl.classList.remove('sim-wrong-shake'), 340); }
      showToast(expected.hint, true);
    }
  }

  function advancePracticeStep() {
    playChime(true);
    stepIndex++;
    renderPlayerStepsBar();
    if (stepIndex >= currentLesson.steps.length) { finishExam(); return; }
    const next = currentLesson.steps[stepIndex];
    $captionBadge.textContent = `اختبار ${stepIndex + 1} / ${currentLesson.steps.length}`;
    $captionText.textContent = next.label;
  }

  function bindStoreEvents() {
    $scRoot.querySelectorAll('[data-sim-id]').forEach(el => {
      const id = el.getAttribute('data-sim-id');
      if (el.tagName === 'INPUT' && el.type !== 'checkbox') {
        el.addEventListener('input', (e) => {
          const val = e.target.value;
          executePosAction(id, val);
          if (id === 'topbar-search-input') {
            const wrap = el.closest('.sc-search-wrap');
            let dd = wrap.querySelector('.sc-search-dropdown');
            if (val.trim().length > 0) {
              if (!dd) { dd = document.createElement('div'); dd.className = 'sc-search-dropdown'; wrap.appendChild(dd); }
              dd.innerHTML = `<div class="sc-search-drop-item" data-sim-id="search-dropdown-products"><span>🏷️</span> <strong>المنتجات:</strong> <span>${val}</span></div><div class="sc-search-drop-item" data-sim-id="search-dropdown-customers"><span>👤</span> <strong>العملاء:</strong> <span>${val}</span></div>`;
              dd.querySelectorAll('[data-sim-id]').forEach(item => { item.onclick = (ev) => { ev.stopPropagation(); handleUserAction(item.getAttribute('data-sim-id')); }; });
            } else if (dd) dd.remove();
          }
        });
        el.addEventListener('focus', () => {
          if (mode === 'practice') {
            const exp = currentLesson.steps[stepIndex];
            if (exp && exp.action === 'type' && exp.target !== id) {
              const filled = getCurrentInputValue(exp.target);
              if (filled.length > 0) { executePosAction(exp.target, filled); advancePracticeStep(); }
            }
          }
        });
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && mode === 'practice') handleUserAction(id, el.value); });
        return;
      }

      if (el.classList.contains('sc-numpad-wrap')) {
        el.querySelectorAll('[data-numpad-key]').forEach(btn => {
          btn.onclick = (e) => {
            if (mode === 'demo') return;
            e.stopPropagation();
            const k = btn.getAttribute('data-numpad-key');
            if (k === 'enter') {
              const submitted = pos.numpadValue || (id === 'cash-numpad' ? String(calcCartTotals().due) : '');
              handleUserAction(id, submitted);
            } else {
              if (k === 'clear') pos.numpadValue = '';
              else if (k === 'back') pos.numpadValue = pos.numpadValue.slice(0, -1);
              else pos.numpadValue += k;
              const disp = el.querySelector('#numpadDisplay');
              if (disp) disp.textContent = pos.numpadValue || '0';
            }
          };
        });
        return;
      }

      el.addEventListener('click', (e) => {
        if (mode === 'demo') return;
        e.stopPropagation();
        handleUserAction(id);
      });
    });
  }

  // ==================== GOLDILOCKS DEMO ENGINE (PULSING CIRCLE + VOICE + 1.0s PAUSE -> CLICK) ====================
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  async function waitIfPaused(token) { while (demoPaused && token === demoToken) await sleep(120); }

  function getRelativeBounds(el) {
    const winRect = $scWindow.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    return {
      x: elRect.left - winRect.left + elRect.width / 2,
      y: elRect.top - winRect.top + elRect.height / 2,
      size: Math.min(130, Math.max(54, Math.max(elRect.width, elRect.height) + 18))
    };
  }

  function showPulseRingOn(el) {
    if (!el) { $simPulseRing.classList.remove('visible'); return; }
    const { x, y, size } = getRelativeBounds(el);
    $simPulseRing.style.left = `${x}px`;
    $simPulseRing.style.top = `${y}px`;
    $simPulseRing.style.width = `${size}px`;
    $simPulseRing.style.height = `${size}px`;
    $simPulseRing.classList.add('visible');
  }

  async function moveCursorTo(el, token) {
    if (!el || token !== demoToken) return;
    await waitIfPaused(token);
    if (token !== demoToken) return;
    const { x, y } = getRelativeBounds(el);
    $simCursor.classList.add('visible');
    $simCursor.style.left = `${x - 4}px`;
    $simCursor.style.top = `${y - 2}px`;
    await sleep(780);
    await waitIfPaused(token);
  }

  async function animateClickAt(el, token) {
    if (!el || token !== demoToken) return;
    await waitIfPaused(token);
    if (token !== demoToken) return;
    const { x, y } = getRelativeBounds(el);
    $simCursor.classList.add('clicking');
    $simRipple.style.left = `${x}px`;
    $simRipple.style.top = `${y}px`;
    $simRipple.classList.remove('animate');
    void $simRipple.offsetWidth;
    $simRipple.classList.add('animate');
    playChime(true);
    await sleep(220);
    $simCursor.classList.remove('clicking');
    await sleep(160);
  }

  async function runDemo() {
    demoToken++;
    const token = demoToken;
    stopAudio();
    mode = 'demo';
    demoPaused = false;
    stepIndex = 0;
    $pauseHud.style.display = 'none';
    $simOverlay.style.display = 'none';
    $floatingCaption.classList.remove('practice-mode');
    resetPosState(currentLesson);
    renderStoreCommerce();
    renderPlayerStepsBar();
    await sleep(350);

    for (let i = 0; i < currentLesson.steps.length; i++) {
      if (token !== demoToken) return;
      stepIndex = i;
      const step = currentLesson.steps[i];
      renderPlayerStepsBar();
      $captionBadge.textContent = `${i + 1} / ${currentLesson.steps.length}`;
      $captionText.textContent = step.label;
      await waitIfPaused(token);

      const targetEl = $scRoot.querySelector(`[data-sim-id="${step.target}"]`);
      if (targetEl) {
        // 1. Place pulsing glowing circle on target + start speaking + glide cursor smoothly!
        $scWindow.querySelectorAll('.sim-target-highlight').forEach(e => e.classList.remove('sim-target-highlight'));
        targetEl.classList.add('sim-target-highlight');
        showPulseRingOn(targetEl);

        const speechP = speakStep(currentLesson.id, step);
        await moveCursorTo(targetEl, token);
        await speechP;
        if (token !== demoToken) return;
        await waitIfPaused(token);

        // 2. Deliberate 1.0-second pause with pulsing glowing circle BEFORE clicking so trainee sees clearly!
        await sleep(1000);
        if (token !== demoToken) return;
        await waitIfPaused(token);

        // 3. Perform the click / typing / numpad entry!
        if (step.action === 'type') {
          await animateClickAt(targetEl, token);
          let built = '';
          for (const ch of String(step.value)) {
            if (token !== demoToken) return;
            await waitIfPaused(token);
            built += ch;
            targetEl.value = built;
            executePosAction(step.target, built);
            await sleep(80);
          }
          if (step.target === 'topbar-search-input') renderStoreCommerce();
        } else if (step.action === 'numpad') {
          pos.numpadValue = '';
          for (const d of String(step.value).split('')) {
            if (token !== demoToken) return;
            const keyBtn = $scRoot.querySelector(`[data-sim-id="${step.target}"] [data-numpad-key="${d}"]`);
            if (keyBtn) {
              showPulseRingOn(keyBtn);
              await moveCursorTo(keyBtn, token);
              await animateClickAt(keyBtn, token);
              pos.numpadValue += d;
              const disp = $scRoot.querySelector('#numpadDisplay');
              if (disp) disp.textContent = pos.numpadValue;
            }
          }
          const enterBtn = $scRoot.querySelector(`[data-sim-id="${step.target}"] [data-numpad-key="enter"]`);
          if (enterBtn) { showPulseRingOn(enterBtn); await moveCursorTo(enterBtn, token); await sleep(450); await animateClickAt(enterBtn, token); }
          executePosAction(step.target, step.value);
        } else {
          await animateClickAt(targetEl, token);
          executePosAction(step.target);
        }

        // 4. Clean 0.65s settle pause after screen transition so trainee absorbs result!
        $simPulseRing.classList.remove('visible');
        await sleep(650);
      }
    }

    $simCursor.classList.remove('visible');
    $simPulseRing.classList.remove('visible');
    showDemoComplete();
  }

  function showDemoComplete() {
    pos.receiptModal = null;
    renderStoreCommerce();
    $simOverlay.innerHTML = `
      <div class="sim-dialog">
        <div class="sim-dialog-icon">✓</div>
        <h2>جاهز للاختبار؟</h2>
        <p>${currentLesson.title} — ${currentLesson.policyNote}</p>
        <div class="sim-dialog-btns">
          <button class="btn-lms green" id="ovExam">اختبار</button>
          <button class="btn-lms ghost" id="ovReplay">↻ إعادة</button>
        </div>
      </div>
    `;
    $simOverlay.style.display = 'flex';
    document.getElementById('ovExam').onclick = startExam;
    document.getElementById('ovReplay').onclick = runDemo;
  }

  function startExam() {
    demoToken++;
    stopAudio();
    mode = 'practice';
    demoPaused = false;
    stepIndex = 0;
    mistakes = 0;
    $pauseHud.style.display = 'none';
    $simOverlay.style.display = 'none';
    $simCursor.classList.remove('visible');
    $simPulseRing.classList.remove('visible');
    $floatingCaption.classList.add('practice-mode');
    resetPosState(currentLesson);
    renderStoreCommerce();
    renderPlayerStepsBar();
    const first = currentLesson.steps[0];
    $captionBadge.textContent = `اختبار 1 / ${currentLesson.steps.length}`;
    $captionText.textContent = first.label;
  }

  function finishExam() {
    pos.receiptModal = null;
    renderStoreCommerce();
    const total = currentLesson.steps.length;
    const accuracy = Math.max(50, Math.round((total / (total + mistakes)) * 100));
    completedMap[currentLesson.id] = { accuracy };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedMap));
    const idx = CURRICULUM.lessons.findIndex(l => l.id === currentLesson.id);
    const next = CURRICULUM.lessons[idx + 1];

    $simOverlay.innerHTML = `
      <div class="sim-dialog">
        <div class="sim-dialog-icon success">✓</div>
        <h2>أتممت الدرس بنجاح!</h2>
        <p>دقة التنفيذ: <strong>${accuracy}%</strong> • أصبح كارت هذا الدرس باللون الأخضر.</p>
        <div class="sim-dialog-btns">
          <button class="btn-lms green" id="ovBackCards">العودة للدروس</button>
          ${next ? `<button class="btn-lms primary" id="ovNextLesson">الدرس التالي ←</button>` : ''}
        </div>
      </div>
    `;
    $simOverlay.style.display = 'flex';
    document.getElementById('ovBackCards').onclick = showDashboard;
    if (next) document.getElementById('ovNextLesson').onclick = () => openLesson(next);
  }

  $btnBackToCards.onclick = showDashboard;
  $btnReplay.onclick = runDemo;
  $btnExam.onclick = startExam;
  $btnMute.onclick = () => {
    muted = !muted;
    if (muted) stopAudio();
    $btnMute.textContent = muted ? '🔇' : '🔊';
  };

  renderDashboard();
})();
