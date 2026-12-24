(() => {
  const TARIFFS = {
    S: { code: "S", nameUk: "Малий (рюкзак/сумка)", nameEn: "Small (backpack/bag)", dims: "35×35×50 см", dimsEn: "35×35×50 cm", price: 25 },
    M: { code: "M", nameUk: "Середній (ручна поклажа)", nameEn: "Medium (cabin bag)", dims: "45×45×60 см", dimsEn: "45×45×60 cm", price: 35 },
    L: { code: "L", nameUk: "Великий (стандартна валіза)", nameEn: "Large (standard suitcase)", dims: "50×70×70 см", dimsEn: "50×70×70 cm", price: 50 },
    XL: { code: "XL", nameUk: "XL (великий багаж)", nameEn: "XL (oversized luggage)", dims: "60×90×80 см", dimsEn: "60×90×80 cm", price: 70 }
  };

  const DEFAULT_LOCKERS = [
    { id: "A-01", size: "S", levelUk: "Секція A • Верхній рівень", levelEn: "Section A • Top level", status: "free" },
    { id: "A-02", size: "S", levelUk: "Секція A • Верхній рівень", levelEn: "Section A • Top level", status: "occupied", pin: "1122", until: "18:30" },
    { id: "A-03", size: "S", levelUk: "Секція A • Верхній рівень", levelEn: "Section A • Top level", status: "free" },
    { id: "A-04", size: "S", levelUk: "Секція A • Верхній рівень", levelEn: "Section A • Top level", status: "free" },
    { id: "A-05", size: "S", levelUk: "Секція A • Верхній рівень", levelEn: "Section A • Top level", status: "occupied", pin: "3344", until: "20:00" },

    { id: "B-01", size: "M", levelUk: "Секція B • Середній рівень", levelEn: "Section B • Middle level", status: "free" },
    { id: "B-02", size: "M", levelUk: "Секція B • Середній рівень", levelEn: "Section B • Middle level", status: "occupied", pin: "2580", until: "19:15" },
    { id: "B-03", size: "M", levelUk: "Секція B • Середній рівень", levelEn: "Section B • Middle level", status: "free" },
    { id: "B-04", size: "M", levelUk: "Секція B • Середній рівень", levelEn: "Section B • Middle level", status: "free" },
    { id: "B-05", size: "M", levelUk: "Секція B • Середній рівень", levelEn: "Section B • Middle level", status: "free" },

    { id: "C-01", size: "L", levelUk: "Секція C • Нижній рівень", levelEn: "Section C • Lower level", status: "occupied", pin: "7788", until: "21:00" },
    { id: "C-02", size: "L", levelUk: "Секція C • Нижній рівень", levelEn: "Section C • Lower level", status: "free" },
    { id: "C-03", size: "L", levelUk: "Секція C • Нижній рівень", levelEn: "Section C • Lower level", status: "free" },
    { id: "C-04", size: "L", levelUk: "Секція C • Нижній рівень", levelEn: "Section C • Lower level", status: "occupied", pin: "9090", until: "22:30" },
    { id: "C-05", size: "L", levelUk: "Секція C • Нижній рівень", levelEn: "Section C • Lower level", status: "free" },

    { id: "D-01", size: "XL", levelUk: "Секція D • Підлоговий рівень", levelEn: "Section D • Floor level", status: "free" },
    { id: "D-02", size: "XL", levelUk: "Секція D • Підлоговий рівень", levelEn: "Section D • Floor level", status: "occupied", pin: "5566", until: "23:00" },
    { id: "D-03", size: "XL", levelUk: "Секція D • Підлоговий рівень", levelEn: "Section D • Floor level", status: "free" },
    { id: "A-06", size: "S", levelUk: "Секція A • Верхній рівень", levelEn: "Section A • Top level", status: "free" },
    { id: "B-06", size: "M", levelUk: "Секція B • Середній рівень", levelEn: "Section B • Middle level", status: "free" }
  ];

  const I18N = {
    uk: {
      helpBtn: "Допомога",
      heroTitle: "Автоматична камера схову",
      actStoreTitle: "Здати речі на зберігання",
      actStoreDesc: "Обрати комірку, встановити час та PIN-код",
      actPickupTitle: "Забрати речі",
      actPickupDesc: "Відкрити комірку за номером та PIN-кодом",
      actExtendTitle: "Продовжити зберігання",
      actExtendDesc: "Додати години до активного замовлення",
      tariffQuickTitle: "Розміри й тарифи",
      tariffDiscountNote: "Знижки: −10% від 12 год, −20% від 24 год",
      btnBack: "Назад",
      btnBackHome: "На головну",
      step1Short: "Комірка",
      step2Short: "Термін і PIN",
      step3Short: "Оплата",
      step4Short: "Готово",
      step1SizeTitle: "1. Оберіть розмір багажу",
      step1MapTitle: "2. Натисніть на вільну комірку на схемі",
      autoPickBtn: "Підібрати вільну комірку",
      legFree: "Вільна",
      legSelected: "Обрана",
      legOccupied: "Зайнята",
      selectCellPrompt: "Оберіть вільну комірку на схемі вище",
      btnNext: "Далі",
      step2DurTitle: "Тривалість зберігання",
      unitHour: "год",
      pbRate: "Тариф за годину:",
      pbDiscount: "Знижка:",
      pbUntil: "Зберігання до:",
      pbTotal: "До сплати:",
      step2PinTitle: "Створіть 4-значний PIN-код",
      genPinBtn: "Згенерувати PIN",
      step2PinHint: "Цей код знадобиться, щоб забрати або продовжити зберігання речей",
      numClear: "Очист.",
      rememberPin: "Запам’ятайте PIN для отримання речей.",
      returnTitle: "Як забрати речі",
      returnHint: "На головному екрані виберіть «Забрати речі», вкажіть номер комірки та введіть PIN.",
      demoLabel: "Зразок QR-коду",
      btnToPay: "Перейти до оплати",
      step3ReviewTitle: "Перевірте деталі замовлення",
      step3EditNote: "Потрібно змінити комірку чи час? Натисніть «Назад» у верхньому меню.",
      step3PayTitle: "Оберіть спосіб оплати (імітація)",
      payCardTitle: "Банківська картка / NFC",
      payCardDesc: "Visa, Mastercard, Apple Pay, Google Pay",
      payCashTitle: "Готівка",
      payCashDesc: "Купюроприймач терміналу",
      payProcessing: "Обробка платежу... Піднесіть картку або смартфон",
      payProcessingCash: "Внесіть готівку в купюроприймач",
      step4Sub: "Покладіть речі всередину та щільно зачиніть дверцята",
      step4LocTitle: "Розташування вашої комірки",
      btnDoorClosedStore: "Я поклав речі та зачинив дверцята",
      pickupCellLabel: "Номер комірки",
      pickupPinLabel: "Введіть 4-значний PIN-код",
      extendHoursLabel: "Додати годин зберігання:",
      btnOpenCell: "Відкрити комірку",
      numpadTitle: "Сенсорна клавіатура PIN",
      btnDoorClosedPickup: "Я забрав речі та зачинив дверцята",
      footerReady: "Термінал № 04",
      footerSupport: "Навчальний прототип • оплата імітується",
      helpModalTitle: "Довідка користувача",
      currency: "грн"
    },
    en: {
      helpBtn: "Help",
      heroTitle: "Luggage storage",
      actStoreTitle: "Store Luggage",
      actStoreDesc: "Choose locker cell, duration & PIN code",
      actPickupTitle: "Pick Up Luggage",
      actPickupDesc: "Open locker by cell number & PIN",
      actExtendTitle: "Extend Storage",
      actExtendDesc: "Add extra hours to active session",
      tariffQuickTitle: "Locker sizes and rates",
      tariffDiscountNote: "Discounts: −10% from 12h, −20% from 24h",
      btnBack: "Back",
      btnBackHome: "Home",
      step1Short: "Locker",
      step2Short: "Time & PIN",
      step3Short: "Payment",
      step4Short: "Done",
      step1SizeTitle: "1. Choose luggage size",
      step1MapTitle: "2. Tap an available locker on the map",
      autoPickBtn: "Find a free locker",
      legFree: "Free",
      legSelected: "Selected",
      legOccupied: "Occupied",
      selectCellPrompt: "Select an available locker cell above",
      btnNext: "Next",
      step2DurTitle: "Storage Duration",
      unitHour: "h",
      pbRate: "Hourly rate:",
      pbDiscount: "Discount:",
      pbUntil: "Valid until:",
      pbTotal: "Total due:",
      step2PinTitle: "Create a 4-digit PIN",
      genPinBtn: "Generate PIN",
      step2PinHint: "You will need this PIN to pick up or extend storage",
      numClear: "Clear",
      rememberPin: "Remember your PIN for pickup.",
      returnTitle: "How to collect your luggage",
      returnHint: "Select Pick Up on the home screen, choose your locker and enter your PIN.",
      demoLabel: "Sample QR code",
      btnToPay: "Proceed to payment",
      step3ReviewTitle: "Review order details",
      step3EditNote: "Need to change locker or duration? Press «Back» above.",
      step3PayTitle: "Select payment method (simulation)",
      payCardTitle: "Bank Card / NFC",
      payCardDesc: "Visa, Mastercard, Apple Pay, Google Pay",
      payCashTitle: "Cash",
      payCashDesc: "Terminal bill acceptor",
      payProcessing: "Processing payment... Tap card or phone",
      payProcessingCash: "Insert cash into the bill acceptor",
      step4Sub: "Place your luggage inside and close the door firmly",
      step4LocTitle: "Your Locker Location",
      btnDoorClosedStore: "I placed luggage & closed the door",
      pickupCellLabel: "Locker Number",
      pickupPinLabel: "Enter 4-digit PIN",
      extendHoursLabel: "Add storage hours:",
      btnOpenCell: "Open Locker",
      numpadTitle: "Touch PIN Keypad",
      btnDoorClosedPickup: "I took luggage & closed the door",
      footerReady: "Terminal #04",
      footerSupport: "Training prototype • simulated payments",
      helpModalTitle: "User Guide",
      currency: "UAH"
    }
  };

  let state = {
    lang: "uk",
    screen: "home",
    lockers: loadLockers().sort((a,b) => a.id.localeCompare(b.id)),
    selectedSizeFilter: null,
    selectedCellId: null,
    hours: 6,
    pin: "",
    payMethod: "card",
    pickupMode: "pickup", // 'pickup' | 'extend'
    pickupCellId: "",
    pickupPin: "",
    extendAddHours: 2,
  };

  function loadLockers() {
    try {
      const saved = localStorage.getItem("smart_lockers_v1");
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return JSON.parse(JSON.stringify(DEFAULT_LOCKERS));
  }

  function saveLockers() {
    try {
      localStorage.setItem("smart_lockers_v1", JSON.stringify(state.lockers));
    } catch (_) {}
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function calcPricing(sizeCode, hours) {
    const tariff = TARIFFS[sizeCode];
    const base = tariff.price * hours;
    let discountPct = 0;
    if (hours >= 24) discountPct = 0.2;
    else if (hours >= 12) discountPct = 0.1;
    const discount = Math.round(base * discountPct);
    const total = base - discount;
    return { rate: tariff.price, base, discount, total, discountPct };
  }

  function displayDate(ms) {
    const d = new Date(ms);
    return d.toLocaleDateString("uk-UA", {day:"2-digit", month:"2-digit"}) + " " +
      d.toLocaleTimeString("uk-UA", {hour:"2-digit", minute:"2-digit"});
  }

  function formatEndTime(hours) {
    return displayDate((state.paidAt || Date.now()) + hours * 3600000);
  }

  function extensionEnd(cell) {
    // Older demo sessions only have a local time of day.
    let end = cell.untilMs;
    if (!end && /^\d\d:\d\d$/.test(cell.until)) {
      const [h,m] = cell.until.split(":").map(Number);
      end = new Date().setHours(h,m,0,0);
    }
    return Math.max(Date.now(), end || 0) + state.extendAddHours * 3600000;
  }

  function showToast(msg) {
    const box = document.getElementById("toastBox");
    box.textContent = msg;
    box.classList.remove("hidden");
    setTimeout(() => box.classList.add("hidden"), 2800);
  }

  function renderClock() {
    document.getElementById("clockDisplay").textContent = displayDate(Date.now()).slice(-5);
  }

  function updateFreeCount() {
    const free = state.lockers.filter(l => l.status === "free").length;
    const total = state.lockers.length;
    const txt = state.lang === "uk"
      ? `Вільних комірок: ${free} з ${total}`
      : `Available lockers: ${free} of ${total}`;
    document.getElementById("freeCellsText").textContent = txt;
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      el.textContent = t(k);
    });
    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
    updateFreeCount();
    renderHomeTariffs();
    renderStep1();
    renderStep2();
    renderStep3();
    if (state.screen === "step4") renderStep4();
    renderPickup();
    document.documentElement.lang = state.lang;
    setScreen(state.screen);
  }

  function setScreen(name) {
    state.screen = name;
    document.getElementById("wizardBackBtn").disabled = name === "step4" || state.paying;
    if (name === "step2") renderStep2();
    if (name === "step3") renderStep3();
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    const target = document.getElementById(`screen-${name}`);
    if (target) target.classList.add("active");

    const wizardBar = document.getElementById("wizardBar");
    const isWizard = ["step1", "step2", "step3", "step4"].includes(name);
    wizardBar.classList.toggle("hidden", !isWizard);

    if (isWizard) {
      const stepNum = Number(name.replace("step", ""));
      document.querySelectorAll(".crumb").forEach(c => {
        const cn = Number(c.dataset.step);
        c.classList.toggle("active", cn === stepNum);
        c.classList.toggle("done", cn < stepNum);
      });
      const pill = document.getElementById("wizardSummaryPill");
      if (state.selectedCellId && stepNum >= 2) {
        const cell = state.lockers.find(l => l.id === state.selectedCellId);
        const p = calcPricing(cell.size, state.hours);
        pill.textContent = `${cell.id} (${cell.size}) • ${state.hours}${t("unitHour")} • ${p.total} ${t("currency")}`;
        pill.classList.remove("hidden");
      } else {
        pill.classList.add("hidden");
      }
    }
  }

  function renderHomeTariffs() {
    const container = document.getElementById("homeTariffCards");
    container.innerHTML = "";
    Object.values(TARIFFS).forEach(tf => {
      const div = document.createElement("div");
      div.className = "tariff-mini";
      div.innerHTML = `
        <div>
          <div class="tariff-mini-code">${tf.code}</div>
          <div class="tariff-mini-dims">${state.lang === "uk" ? tf.dims : tf.dimsEn}</div>
        </div>
        <div class="tariff-mini-price">${tf.price} ${t("currency")}/${t("unitHour")}</div>
      `;
      container.appendChild(div);
    });
  }

  function renderStep1() {
    const list = document.getElementById("sizeFilterList");
    list.innerHTML = "";
    Object.values(TARIFFS).forEach(tf => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `size-card ${state.selectedSizeFilter === tf.code ? "active" : ""}`;
      btn.innerHTML = `
        <div class="size-badge">${tf.code}</div>
        <div class="size-meta">
          <div class="size-name">${state.lang === "uk" ? tf.nameUk : tf.nameEn}</div>
          <div class="size-dims">${state.lang === "uk" ? tf.dims : tf.dimsEn}</div>
        </div>
        <div class="size-price">${tf.price} ${t("currency")}/${t("unitHour")}</div>
      `;
      btn.addEventListener("click", () => {
        state.selectedSizeFilter = state.selectedSizeFilter === tf.code ? null : tf.code;
        if (state.selectedCellId) {
          const cur = state.lockers.find(l => l.id === state.selectedCellId);
          if (state.selectedSizeFilter && cur && cur.size !== state.selectedSizeFilter) {
            state.selectedCellId = null;
          }
        }
        renderStep1();
      });
      list.appendChild(btn);
    });

    const rack = document.getElementById("lockerRack");
    rack.innerHTML = "";
    state.lockers.forEach(cell => {
      const b = document.createElement("button");
      b.type = "button";
      const isOccupied = cell.status === "occupied";
      const isSelected = state.selectedCellId === cell.id;
      const isDimmed = state.selectedSizeFilter && cell.size !== state.selectedSizeFilter;
      b.className = `cell-btn ${isOccupied ? "occupied" : ""} ${isSelected ? "selected" : ""} ${isDimmed ? "dimmed" : ""}`;
      b.style.gridColumnStart = Number(cell.id.slice(2));
      b.disabled = isOccupied;
      b.innerHTML = `
        <span class="cell-id">${cell.id}</span>
        <span class="cell-size">${cell.size} • ${TARIFFS[cell.size].price} ${t("currency")}</span>
      `;
      b.addEventListener("click", () => {
        state.selectedCellId = cell.id;
        state.selectedSizeFilter = cell.size;
        renderStep1();
      });
      rack.appendChild(b);
    });

    const info = document.getElementById("selectedCellInfo");
    const nextBtn = document.getElementById("step1NextBtn");
    if (state.selectedCellId) {
      const cell = state.lockers.find(l => l.id === state.selectedCellId);
      const tf = TARIFFS[cell.size];
      const lvl = state.lang === "uk" ? cell.levelUk : cell.levelEn;
      info.innerHTML = state.lang === "uk"
        ? `<strong>Обрана комірка ${cell.id}</strong> (${tf.code}, ${tf.dims}) - ${lvl} • <strong>${tf.price} грн/год</strong>`
        : `<strong>Selected locker ${cell.id}</strong> (${tf.code}, ${tf.dimsEn}) - ${lvl} • <strong>${tf.price} UAH/h</strong>`;
      nextBtn.disabled = false;
    } else {
      info.innerHTML = `<span class="placeholder-text">${t("selectCellPrompt")}</span>`;
      nextBtn.disabled = true;
    }
  }

  function renderStep2() {
    if (!state.selectedCellId) return;
    const cell = state.lockers.find(l => l.id === state.selectedCellId);
    const pricing = calcPricing(cell.size, state.hours);

    document.getElementById("hoursSlider").value = state.hours;
    document.getElementById("hoursVal").textContent = state.hours;
    document.querySelectorAll("#quickHours .qh-btn").forEach(b => {
      b.classList.toggle("active", Number(b.dataset.hours) === state.hours);
    });

    document.getElementById("pbRateVal").textContent = `${pricing.rate} ${t("currency")}`;
    document.getElementById("pbDiscountVal").textContent = pricing.discount > 0
      ? `−${pricing.discount} ${t("currency")} (${Math.round(pricing.discountPct * 100)}%)`
      : `0 ${t("currency")}`;
    document.getElementById("pbUntilVal").textContent = formatEndTime(state.hours);
    document.getElementById("pbTotalVal").textContent = `${pricing.total} ${t("currency")}`;

    if (state.screen === "step2") document.getElementById("wizardSummaryPill").textContent =
      `${cell.id} (${cell.size}) • ${state.hours}${t("unitHour")} • ${pricing.total} ${t("currency")}`;
    const digits = document.querySelectorAll("#storePinBoxes .pin-digit");
    digits.forEach((inp, i) => {
      const ch = state.pin[i] || "";
      inp.value = ch;
      inp.classList.toggle("filled", ch !== "");
    });
    document.getElementById("step2NextBtn").disabled = state.pin.length !== 4;
  }

  function renderStep3() {
    if (!state.selectedCellId) return;
    const cell = state.lockers.find(l => l.id === state.selectedCellId);
    const tf = TARIFFS[cell.size];
    const pricing = calcPricing(cell.size, state.hours);
    const maskedPin = state.pin ? `${state.pin[0]}••${state.pin[3]}` : "••••";

    const rows = state.lang === "uk"
      ? [
          ["Комірка", `${cell.id} (${tf.code}, ${tf.dims})`],
          ["Розташування", cell.levelUk],
          ["Тривалість", `${state.hours} год (до ${formatEndTime(state.hours)})`],
          ["PIN-код доступу", maskedPin],
          ["Знижка", pricing.discount > 0 ? `−${pricing.discount} грн` : "-"],
          ["До сплати", `<strong>${pricing.total} грн</strong>`]
        ]
      : [
          ["Locker", `${cell.id} (${tf.code}, ${tf.dimsEn})`],
          ["Location", cell.levelEn],
          ["Duration", `${state.hours} h (until ${formatEndTime(state.hours)})`],
          ["Access PIN", maskedPin],
          ["Discount", pricing.discount > 0 ? `−${pricing.discount} UAH` : "-"],
          ["Total due", `<strong>${pricing.total} UAH</strong>`]
        ];

    const grid = document.getElementById("reviewGrid");
    grid.innerHTML = rows.map(([k, v]) => `<div class="review-row"><span>${k}</span><span>${v}</span></div>`).join("");

    document.getElementById("payProgressLabel").textContent =
      t(state.payMethod === "cash" ? "payProcessingCash" : "payProcessing");
    document.querySelectorAll("#payMethods .pay-option").forEach(opt => {
      const inp = opt.querySelector("input");
      opt.classList.toggle("selected", inp.value === state.payMethod);
      inp.checked = inp.value === state.payMethod;
    });

    document.getElementById("payBtnText").textContent = state.lang === "uk"
      ? `Сплатити ${pricing.total} грн`
      : `Pay ${pricing.total} UAH`;
  }

  function renderMiniRack(containerId, targetCellId) {
    const box = document.getElementById(containerId);
    box.innerHTML = "";
    state.lockers.forEach(cell => {
      const d = document.createElement("div");
      d.style.gridColumnStart = Number(cell.id.slice(2));
      d.className = `mini-cell ${cell.id === targetCellId ? "target" : ""}`;
      d.textContent = cell.id;
      box.appendChild(d);
    });
  }

  function renderStep4() {
    if (!state.selectedCellId) return;
    const cell = state.lockers.find(l => l.id === state.selectedCellId);


    document.getElementById("openedBannerTitle").textContent = state.lang === "uk"
      ? `Оплата успішна! Комірка ${cell.id} відкрита`
      : `Payment successful! Locker ${cell.id} is open`;

    renderMiniRack("step4MiniRack", cell.id);
    document.getElementById("step4LocHint").textContent = state.lang === "uk" ? cell.levelUk : cell.levelEn;
  }

  function renderPickup() {
    const isExtend = state.pickupMode === "extend";
    document.getElementById("pickupPageTitle").textContent = isExtend
      ? (state.lang === "uk" ? "Продовжити зберігання речей" : "Extend Luggage Storage")
      : (state.lang === "uk" ? "Забрати речі з камери схову" : "Pick Up Luggage");

    document.getElementById("extendExtraBlock").classList.toggle("hidden", !isExtend);
    document.getElementById("pickupSubmitBtn").querySelector("span").textContent = isExtend
      ? (state.lang === "uk" ? "Доплатити та продовжити" : "Pay & Extend")
      : t("btnOpenCell");

    document.getElementById("pickupCellInput").value = state.pickupCellId;

    const selected = state.lockers.find(l => l.id === state.pickupCellId);
    document.getElementById("pickupSubmitBtn").disabled = !selected || state.pickupPin.length !== 4;
    if (isExtend && selected) {
      const price = calcPricing(selected.size, state.extendAddHours).total;
      document.querySelector("#pickupSubmitBtn span").textContent = state.lang === "uk"
        ? `Сплатити ${price} грн • до ${displayDate(extensionEnd(selected))}`
        : `Pay ${price} UAH • until ${displayDate(extensionEnd(selected))}`;
    }
    const chips = document.getElementById("occupiedChips");
    chips.innerHTML = "";
    const occupied = state.lockers.filter(l => l.status === "occupied");
    occupied.forEach(l => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `occ-chip ${state.pickupCellId === l.id ? "active" : ""}`;
      b.textContent = l.id;
      b.addEventListener("click", () => {
        state.pickupCellId = l.id;
        state.pickupPin = "";
        document.getElementById("pickupError").classList.add("hidden");
        renderPickup();
      });
      chips.appendChild(b);
    });

    const digits = document.querySelectorAll("#pickupPinBoxes .pin-digit");
    digits.forEach((inp, i) => {
      const ch = state.pickupPin[i] || "";
      inp.value = ch;
      inp.classList.toggle("filled", ch !== "");
    });
  }

  // Event Bindings
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.addEventListener("click", () => {
      state.lang = b.dataset.lang;
      applyI18n();
    });
  });

  document.getElementById("helpBtn").addEventListener("click", () => {
    const body = document.getElementById("helpModalBody");
    body.innerHTML = state.lang === "uk"
      ? `
        <p><strong>Як здати речі:</strong> 1) Оберіть розмір і вільну комірку на схемі; 2) Вкажіть тривалість та придумайте 4-значний PIN; 3) Сплатіть карткою або готівкою; 4) Покладіть багаж у підсвічену комірку та зачиніть дверцята.</p>
        <p><strong>Як забрати речі:</strong> Натисніть «Забрати речі», вкажіть номер комірки та ваш PIN-код.</p>
        <p><strong>Заборонено зберігати:</strong> вибухонебезпечні, легкозаймисті, токсичні речовини, зброю та продукти, що швидко псуються.</p>
      `
      : `
        <p><strong>How to store:</strong> 1) Pick size & free locker on map; 2) Set duration & 4-digit PIN; 3) Pay by card or cash; 4) Place luggage in the highlighted locker and close the door.</p>
        <p><strong>How to pick up:</strong> Tap «Pick Up Luggage», enter locker number and your PIN.</p>
        <p><strong>Prohibited items:</strong> explosives, flammables, toxic materials, weapons, and perishable goods.</p>
      `;
    document.getElementById("helpModal").classList.remove("hidden");
  });

  document.getElementById("closeHelpBtn").addEventListener("click", () => {
    document.getElementById("helpModal").classList.add("hidden");
  });

  document.getElementById("btnStartStore").addEventListener("click", () => {
    state.selectedSizeFilter = null;
    state.selectedCellId = null;
    state.pin = "";
    state.hours = 6;
    state.paidAt = null;
    state.payMethod = "card";
    renderStep1();
    setScreen("step1");
  });

  document.getElementById("btnStartPickup").addEventListener("click", () => {
    state.pickupMode = "pickup";
    const firstOcc = state.lockers.find(l => l.status === "occupied");
    state.pickupCellId = firstOcc ? firstOcc.id : "";
    state.pickupPin = "";
    document.getElementById("pickupNumpadCard").classList.remove("hidden");
    document.getElementById("pickupOpenedCard").classList.add("hidden");
    document.getElementById("pickupError").classList.add("hidden");
    renderPickup();
    setScreen("pickup");
  });

  document.getElementById("btnStartExtend").addEventListener("click", () => {
    state.pickupMode = "extend";
    const firstOcc = state.lockers.find(l => l.status === "occupied");
    state.pickupCellId = firstOcc ? firstOcc.id : "";
    state.pickupPin = "";
    document.getElementById("pickupNumpadCard").classList.remove("hidden");
    document.getElementById("pickupOpenedCard").classList.add("hidden");
    document.getElementById("pickupError").classList.add("hidden");
    renderPickup();
    setScreen("pickup");
  });

  document.getElementById("wizardBackBtn").addEventListener("click", () => {
    if (state.screen === "step1") setScreen("home");
    else if (state.screen === "step2") setScreen("step1");
    else if (state.screen === "step3") setScreen("step2");
    else if (state.screen === "step4") setScreen("home");
  });

  document.getElementById("pickupBackBtn").addEventListener("click", () => setScreen("home"));

  document.getElementById("autoPickBtn").addEventListener("click", () => {
    const candidates = state.lockers.filter(l => l.status === "free" && (!state.selectedSizeFilter || l.size === state.selectedSizeFilter));
    if (candidates.length > 0) {
      state.selectedCellId = candidates[0].id;
      state.selectedSizeFilter = candidates[0].size;
      renderStep1();
    } else showToast(state.lang === "uk" ? "Немає вільних комірок" : "No free lockers");
  });

  document.getElementById("step1NextBtn").addEventListener("click", () => {
    renderStep2();
    setScreen("step2");
  });

  document.querySelectorAll("#quickHours .qh-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.hours = Number(btn.dataset.hours);
      renderStep2();
    });
  });

  document.getElementById("hoursSlider").addEventListener("input", e => {
    state.hours = Number(e.target.value);
    renderStep2();
  });

  document.getElementById("hoursMinus").addEventListener("click", () => {
    if (state.hours > 1) { state.hours--; renderStep2(); }
  });

  document.getElementById("hoursPlus").addEventListener("click", () => {
    if (state.hours < 48) { state.hours++; renderStep2(); }
  });

  document.getElementById("genPinBtn").addEventListener("click", () => {
    state.pin = String(Math.floor(1000 + Math.random() * 9000));
    renderStep2();
  });

  document.querySelectorAll("#storeNumpad .num-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const num = btn.dataset.num;
      const act = btn.dataset.action;
      if (num !== undefined && state.pin.length < 4) state.pin += num;
      else if (act === "back") state.pin = state.pin.slice(0, -1);
      else if (act === "clear") state.pin = "";
      renderStep2();
    });
  });

  document.getElementById("step2NextBtn").addEventListener("click", () => {
    renderStep3();
    setScreen("step3");
  });

  document.querySelectorAll("#payMethods .pay-option").forEach(opt => {
    opt.addEventListener("click", () => {
      state.payMethod = opt.querySelector("input").value;
      renderStep3();
    });
  });

  document.getElementById("payNowBtn").addEventListener("click", () => {
    const prog = document.getElementById("payProgress");
    const fill = document.getElementById("payProgressFill");
    const btn = document.getElementById("payNowBtn");
    prog.classList.remove("hidden");
    btn.disabled = true;
    state.paying = true;
    setScreen("step3");
    fill.style.width = "0%";
    setTimeout(() => { fill.style.width = "100%"; }, 50);
    setTimeout(() => {
      prog.classList.add("hidden");
      btn.disabled = false;
      state.paying = false;
      state.paidAt = Date.now();
      renderStep4();
      setScreen("step4");
    }, 1200);
  });

  document.getElementById("closeDoorStoreBtn").addEventListener("click", () => {
    const cell = state.lockers.find(l => l.id === state.selectedCellId);
    if (cell) {
      cell.status = "occupied";
      cell.pin = state.pin;
      cell.untilMs = state.paidAt + state.hours * 3600000;
      cell.until = displayDate(cell.untilMs);
      cell.method = state.payMethod;
      saveLockers();
      updateFreeCount();
      showToast(state.lang === "uk"
        ? `Комірку ${cell.id} заблоковано! Приємної прогулянки!`
        : `Locker ${cell.id} locked! Have a nice day!`);
    }
    setScreen("home");
  });

  document.querySelectorAll("#pickupNumpad .num-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const num = btn.dataset.num;
      const act = btn.dataset.action;
      if (num !== undefined && state.pickupPin.length < 4) state.pickupPin += num;
      else if (act === "back") state.pickupPin = state.pickupPin.slice(0, -1);
      else if (act === "clear") state.pickupPin = "";
      document.getElementById("pickupError").classList.add("hidden");
      renderPickup();
    });
  });

  document.querySelectorAll("#extendHoursBtns .qh-btn").forEach(b => {
    b.addEventListener("click", () => {
      state.extendAddHours = Number(b.dataset.add);
      document.querySelectorAll("#extendHoursBtns .qh-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      renderPickup();
    });
  });

  document.getElementById("pickupSubmitBtn").addEventListener("click", () => {
    const cell = state.lockers.find(l => l.id === state.pickupCellId);
    const err = document.getElementById("pickupError");
    if (!cell || cell.status !== "occupied" || cell.pin !== state.pickupPin) {
      err.textContent = state.lang === "uk"
        ? "Невірний номер комірки або PIN-код. Спробуйте ще раз."
        : "Invalid locker number or PIN code. Please try again.";
      err.classList.remove("hidden");
      return;
    }
    if (state.pickupMode === "extend") {
      cell.untilMs = extensionEnd(cell);
      cell.until = displayDate(cell.untilMs);
      saveLockers();
      showToast(state.lang === "uk"
        ? `Зберігання комірки ${cell.id} продовжено до ${cell.until}`
        : `Locker ${cell.id} extended until ${cell.until}`);
      setScreen("home");
      return;
    }
    document.getElementById("pickupNumpadCard").classList.add("hidden");
    document.getElementById("pickupOpenedCard").classList.remove("hidden");
    document.getElementById("pickupOpenedTitle").textContent = state.lang === "uk"
      ? `Комірка ${cell.id} відкрита!`
      : `Locker ${cell.id} is open!`;
    renderMiniRack("pickupMiniRack", cell.id);
  });

  document.getElementById("closeDoorPickupBtn").addEventListener("click", () => {
    const cell = state.lockers.find(l => l.id === state.pickupCellId);
    if (cell) {
      cell.status = "free";
      for (const key of ["pin","until","untilMs","ticket","method"]) delete cell[key];
      saveLockers();
      updateFreeCount();
      showToast(state.lang === "uk"
        ? `Комірку ${cell.id} звільнено. Дякуємо!`
        : `Locker ${cell.id} is now free. Thank you!`);
    }
    setScreen("home");
  });

  renderClock();
  setInterval(renderClock, 1000);
  if (new URLSearchParams(location.search).get("lang") === "en") state.lang = "en";
  applyI18n();
  setScreen("home");

})();
