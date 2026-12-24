const photos = [
  "assets/car-01.webp",
  "assets/car-02.webp",
  "assets/car-03.webp",
  "assets/car-04.webp",
];

const CREDIT_PRICE = 2549000;
const RATE = 0.14;
let photoIndex = 0;

const forms = {
  callback: {
    title: "Заказать звонок",
    text: "Оставьте телефон, менеджер салона перезвонит по этому автомобилю.",
    submit: "Отправить",
    success: "Заявка принята. Менеджер свяжется с вами.",
  },
  testdrive: {
    title: "Запишитесь на тест-драйв HAVAL CITY Jolion",
    text: "Комплектация Премиум. HAVAL CITY ИЮЛЬ, Челябинск, Копейское шоссе, 88/9. Ежедневно 9:00–21:00.",
    submit: "Записаться на тест-драйв",
    success: "Заявка принята. Менеджер согласует время тест-драйва.",
  },
  visit: {
    title: "Запишитесь посмотреть HAVAL CITY Jolion",
    text: "HAVAL CITY ИЮЛЬ, Челябинск, Копейское шоссе, 88/9. Ежедневно 9:00–21:00.",
    submit: "Записаться на просмотр",
    success: "Заявка принята. Менеджер согласует время визита.",
  },
  book: {
    title: "Зафиксировать цену на HAVAL CITY Jolion на 48 часов",
    text: "Предоплата не нужна. Комплектация Премиум, цвет чёрный. Менеджер подтвердит фиксацию цены по этой машине.",
    submit: "Отправить заявку",
    success: "Заявка принята. Менеджер подтвердит фиксацию цены и перезвонит.",
  },
  offer: {
    title: "Предложить свою цену",
    text: "Укажите телефон и сумму. Менеджер свяжется с вами по этому автомобилю.",
    submit: "Отправить предложение",
    success: "Предложение принято. Менеджер свяжется с вами.",
    extra: "Ваша цена, ₽",
  },
  pricedrop: {
    title: "Сообщить о снижении цены",
    text: "Оставьте телефон. Сообщим, если цена на этот автомобиль снизится.",
    submit: "Сообщить о снижении цены",
    success: "Сообщим, если цена на этот автомобиль снизится.",
  },
  credit: {
    title: "Заявка на кредит",
    text: "Предварительный расчёт не является решением банка. Менеджер уточнит условия по этой машине.",
    submit: "Оставить заявку",
    success: "Заявка принята. Менеджер свяжется с вами.",
  },
  chat: {
    title: "Чат с менеджером",
    text: "HAVAL CITY Jolion Премиум, цена 2 449 000 ₽. Напишите вопрос, менеджер ответит в чате сайта.",
    submit: "Отправить",
    success: "Сообщение принято. Менеджер ответит в чате.",
  },
};

const money = (n) => `${Math.round(n).toLocaleString("ru-RU")} ₽`;

const payNow = () => {
  const downPct = Number(document.getElementById("downRange").value);
  const months = Number(document.getElementById("termRange").value);
  const loan = CREDIT_PRICE * (1 - downPct / 100);
  const years = months / 12;
  return Math.floor((loan * (1 + RATE * years)) / months);
};

function updateCredit() {
  const downPct = Number(document.getElementById("downRange").value);
  const months = Number(document.getElementById("termRange").value);
  const down = CREDIT_PRICE * (downPct / 100);
  const loan = CREDIT_PRICE - down;
  document.getElementById("downPercent").textContent = `${downPct}%`;
  document.getElementById("creditDown").value = money(down);
  document.getElementById("termLabel").textContent = `${months} мес.`;
  document.getElementById("loanSum").textContent = money(loan);
  document.querySelectorAll(".js-pay").forEach((el) => {
    el.textContent = payNow().toLocaleString("ru-RU");
  });
}

function setPhoto(index) {
  photoIndex = (index + photos.length) % photos.length;
  const src = photos[photoIndex];
  document.getElementById("mainPhoto").src = src;
  document.getElementById("lightboxImg").src = src;
  document.getElementById("photoCount").textContent = `${photoIndex + 1} / ${photos.length}`;
  document.querySelectorAll("[data-photo]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.photo) === photoIndex);
  });
}

function openModal(key) {
  const cfg = forms[key];
  if (!cfg) return;
  const modal = document.getElementById("modal");
  document.getElementById("modalTitle").textContent = cfg.title;
  document.getElementById("modalText").textContent = cfg.text;
  document.getElementById("modalSubmit").textContent = cfg.submit;
  document.getElementById("modalSuccess").textContent = cfg.success;
  document.getElementById("modalSuccess").classList.remove("is-visible");
  document.getElementById("modalForm").reset();
  const extra = document.getElementById("modalExtra");
  if (cfg.extra) {
    extra.hidden = false;
    extra.required = true;
    extra.placeholder = cfg.extra;
    extra.type = "text";
  } else {
    extra.hidden = true;
    extra.required = false;
  }
  modal.dataset.form = key;
  modal.classList.add("is-open");
}

function closeModal() {
  document.getElementById("modal").classList.remove("is-open");
}

function setTab(name) {
  document.querySelectorAll(".tabs__btn").forEach((btn) => {
    const on = btn.dataset.tab === name;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  });
  document.querySelectorAll(".tabs__panel").forEach((panel) => {
    const on = panel.dataset.panel === name;
    panel.classList.toggle("is-active", on);
    panel.hidden = !on;
  });
}

document.querySelectorAll("[data-photo]").forEach((btn) => {
  btn.addEventListener("click", () => setPhoto(Number(btn.dataset.photo)));
});

document.getElementById("prevPhoto").addEventListener("click", () => setPhoto(photoIndex - 1));
document.getElementById("nextPhoto").addEventListener("click", () => setPhoto(photoIndex + 1));

document.getElementById("mainPhoto").addEventListener("click", () => {
  document.getElementById("lightbox").classList.add("is-open");
});
document.getElementById("lightbox").addEventListener("click", () => {
  document.getElementById("lightbox").classList.remove("is-open");
});

document.querySelectorAll("[data-modal]").forEach((el) => {
  el.addEventListener("click", () => openModal(el.dataset.modal));
});

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.getElementById("modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") closeModal();
});

document.getElementById("modalForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("modalSuccess").classList.add("is-visible");
});

document.querySelectorAll("form[data-form]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.querySelector(".success").classList.add("is-visible");
  });
});

document.querySelectorAll(".tabs__btn").forEach((btn) => {
  btn.addEventListener("click", () => setTab(btn.dataset.tab));
});

document.getElementById("openEquip").addEventListener("click", () => {
  setTab("equip");
  document.getElementById("infoTabs").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("downRange").addEventListener("input", updateCredit);
document.getElementById("termRange").addEventListener("input", updateCredit);

document.getElementById("favBtn").addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("is-on");
});
document.getElementById("compareBtn").addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("is-on");
});

const cities = {
  Екатеринбург: { phone: "+7 (343) 302-15-87", tel: "+73433021587" },
  Челябинск: { phone: "+7 (351) 242-57-73", tel: "+73512425773" },
};

document.getElementById("cityToggle").addEventListener("click", () => {
  const next = document.getElementById("cityName").textContent === "Екатеринбург" ? "Челябинск" : "Екатеринбург";
  document.getElementById("cityName").textContent = next;
  const phone = document.getElementById("headerPhone");
  phone.href = `tel:${cities[next].tel}`;
  phone.querySelector("strong").textContent = cities[next].phone;
  document.querySelectorAll(".js-global-phone").forEach((el) => {
    el.href = `tel:${cities[next].tel}`;
    el.textContent = cities[next].phone;
  });
});

document.querySelectorAll('.feedback__form input[name="phone"]').forEach((input) => {
  input.addEventListener("input", () => {
    let digits = input.value.replace(/\D/g, "");
    if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
    if (digits && !digits.startsWith("7")) digits = `7${digits}`;
    digits = digits.slice(0, 11);
    if (!digits) {
      input.value = "";
      return;
    }
    let out = "+7";
    if (digits.length > 1) out += ` (${digits.slice(1, 4)}`;
    if (digits.length >= 4) out += `) ${digits.slice(4, 7)}`;
    if (digits.length >= 7) out += `-${digits.slice(7, 9)}`;
    if (digits.length >= 9) out += `-${digits.slice(9, 11)}`;
    input.value = out;
  });
});

const PRICE_HISTORY = [
  { date: "18.09", price: 2549000 },
  { date: "02.10", price: 2529000 },
  { date: "21.10", price: 2509000 },
  { date: "08.11", price: 2489000 },
  { date: "27.11", price: 2469000 },
  { date: "16.12", price: 2449000 },
];

function formatChartPrice(value, compact) {
  if (!compact) return value.toLocaleString("ru-RU");
  return `${(value / 1000000).toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 3 })} млн`;
}

function renderPriceHistory() {
  const svg = document.getElementById("priceHistoryChart");
  const width = Math.max(280, Math.round(svg.parentElement.clientWidth - 16));
  const compact = width < 460;
  const height = compact ? 268 : 280;
  const pad = { top: 34, right: compact ? 16 : 22, bottom: compact ? 52 : 40, left: compact ? 62 : 78 };
  const prices = PRICE_HISTORY.map((item) => item.price);
  const step = 50000;
  const min = Math.floor((Math.min(...prices) - 10000) / step) * step;
  const max = Math.ceil((Math.max(...prices) + 10000) / step) * step;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xAt = (index) => pad.left + (plotW * index) / (PRICE_HISTORY.length - 1);
  const yAt = (price) => pad.top + ((max - price) / (max - min)) * plotH;
  const tickValues = Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => min + step * i);

  const grid = tickValues.map((value) => {
    const y = yAt(value);
    return `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e4e8f4" stroke-width="1"/>
      <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="#8d99ae" font-size="${compact ? 10 : 11}" font-family="Wix Madefor Text, sans-serif">${formatChartPrice(value, compact)}</text>`;
  }).join("");

  const points = PRICE_HISTORY.map((item, index) => `${xAt(index)},${yAt(item.price)}`).join(" ");
  const dots = PRICE_HISTORY.map((item, index) => {
    const x = xAt(index);
    const y = yAt(item.price);
    const last = index === PRICE_HISTORY.length - 1;
    const anchor = index === 0 ? "start" : last ? "end" : "middle";
    const labelX = index === 0 ? x + 8 : last ? x - 8 : x;
    const labelBelow = compact && index % 2 === 1;
    const labelY = labelBelow ? y + 18 : y - 12;
    return `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="${last ? "#51c767" : "#2f6fed"}" stroke-width="3"/>
      <text x="${labelX}" y="${labelY}" text-anchor="${anchor}" fill="#383b56" font-size="${compact ? 10 : 12}" font-weight="700" font-family="Wix Madefor Text, sans-serif">${formatChartPrice(item.price, compact)}</text>
      <text x="${x}" y="${height - 14}" text-anchor="middle" fill="#8d99ae" font-size="${compact ? 10 : 12}" font-family="Wix Madefor Text, sans-serif">${item.date}</text>`;
  }).join("");

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.innerHTML = `${grid}
    <polyline points="${points}" fill="none" stroke="#2f6fed" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}`;
}

document.getElementById("priceHistoryBtn").addEventListener("click", () => {
  const button = document.getElementById("priceHistoryBtn");
  const panel = document.getElementById("priceHistory");
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", open ? "true" : "false");
  panel.hidden = !open;
  if (open) renderPriceHistory();
});

window.addEventListener("resize", () => {
  if (!document.getElementById("priceHistory").hidden) renderPriceHistory();
});

const priceBlock = document.getElementById("priceBlock");
const sticky = document.getElementById("stickyBar");
const onScroll = () => {
  if (window.innerWidth > 768) {
    sticky.classList.remove("is-visible");
    document.body.classList.remove("sticky-on");
    return;
  }
  const gone = priceBlock.getBoundingClientRect().bottom < 80;
  sticky.classList.toggle("is-visible", gone);
  document.body.classList.toggle("sticky-on", gone);
};
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

updateCredit();
setPhoto(0);
