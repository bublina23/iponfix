let currentLang = 'cs';

const i18n = {
  cs: {
    selectBrandFirst: "— Nejprve vyberte značku —",
    selectModel: "— Vyberte model —",
    display: "Displej",
    battery: "Baterie",
    back: "Zadní sklo",
    connector: "Nabíjecí konektor",
    other: "Jiné opravy",
    byAgreement: "Po domluvě",
    byAgreementText: "Cena opravy je <strong>po domluvě</strong>. Zavolejte nebo napište na"
  },
  en: {
    selectBrandFirst: "— Select brand first —",
    selectModel: "— Select model —",
    display: "Screen",
    battery: "Battery",
    back: "Back glass",
    connector: "Charging port",
    other: "Other repairs",
    byAgreement: "By agreement",
    byAgreementText: "Repair price is <strong>by agreement</strong>. Call or write to"
  },
  ua: {
    selectBrandFirst: "— Спочатку виберіть бренд —",
    selectModel: "— Виберіть модель —",
    display: "Дисплей",
    battery: "Батарея",
    back: "Заднє скло",
    connector: "Роз’єм зарядки",
    other: "Інший ремонт",
    byAgreement: "За домовленістю",
    byAgreementText: "Ціна ремонту <strong>за домовленістю</strong>. Зателефонуйте або напишіть на"
  }
};

const priceData = {
  apple: [
    { model: "iPhone 16 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 16 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 16 Plus", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 16", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15 Plus", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14 Plus", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13 mini", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12 mini", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 11 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 11 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone 11", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone XS Max", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone XS", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone XR", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone X", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone SE (2022)", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "iPhone SE (2020)", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Jiné / Další modely Apple", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", connector: "Po domluvě", other: "Po domluvě" }
  ],
  samsung: [
    { model: "Galaxy S24 Ultra", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S24+ / S24", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S23 Ultra", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S23+ / S23 / S23 FE", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S22 Ultra / S22+ / S22", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S21 Ultra / S21+ / S21 / S21 FE", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S20 / S20 FE / S10", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A55 / A54 / A53", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A35 / A34 / A33", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A25 / A24 / A23", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A15 / A14 / A13", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A52 / A52s / A51", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Jiné / Další modely Samsung", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", connector: "Po domluvě", other: "Po domluvě" }
  ],
  xiaomi: [
    { model: "Xiaomi 14 / 14 Ultra / 13 / 13T", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Xiaomi 12 / 12T / 11T / 11 Lite", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 13 Pro+ / 13 Pro / 13", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 12 Pro / 12 / 12S", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 11 Pro / 11 / 11S", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 10 Pro / 10 / 9", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Redmi 13C / 12 / 12C / A2 / A3", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "POCO X6 Pro / X6 / X5 Pro / X5", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "POCO F5 / F4 / F3 / M6 Pro / M5", display: "— Kč", battery: "— Kč", back: "— Kč", connector: "— Kč", other: "Po domluvě" },
    { model: "Jiné / Další modely Xiaomi", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", connector: "Po domluvě", other: "Po domluvě" }
  ],
  motorola: [
    { model: "Všechny modely Motorola", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", connector: "Po domluvě", other: "Po domluvě" }
  ],
  huawei: [
    { model: "Všechny modely Huawei", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", connector: "Po domluvě", other: "Po domluvě" }
  ],
  honor: [
    { model: "Všechny modely Honor", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", connector: "Po domluvě", other: "Po domluvě" }
  ],
  jine: [
    { model: "Ostatní značky a modely", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", connector: "Po domluvě", other: "Po domluvě" }
  ]
};

function translateVal(val) {
  return val === "Po domluvě" ? i18n[currentLang].byAgreement : val;
}

// ===== CENÍK =====
function onBrandChange(brand) {
  const modelSelect = document.getElementById('select-model');
  const resultDiv = document.getElementById('price-result');
  resultDiv.innerHTML = '';

  if (!brand || !priceData[brand]) {
    modelSelect.disabled = true;
    modelSelect.innerHTML = `<option value="">${i18n[currentLang].selectBrandFirst}</option>`;
    return;
  }

  const models = priceData[brand];
  modelSelect.disabled = false;
  modelSelect.innerHTML =
    `<option value="">${i18n[currentLang].selectModel}</option>` +
    models.map((item, idx) => `<option value="${idx}">${item.model}</option>`).join('');

  if (models.length === 1) {
    modelSelect.value = '0';
    onModelChange('0');
  }
}

function onModelChange(modelIndex) {
 function onModelChange(modelIndex) {
  const brand = document.getElementById('select-brand').value;
  const resultDiv = document.getElementById('price-result');
  const t = i18n[currentLang];

  if (!brand || modelIndex === '') {
    resultDiv.innerHTML = '';
    return;
  }

  const item = priceData[brand][modelIndex];
  const allByAgreement =
    item.display === "Po domluvě" &&
    item.battery === "Po domluvě" &&
    item.back === "Po domluvě" &&
    item.connector === "Po domluvě" &&
    item.other === "Po domluvě";

  // Pokud je celý model po domluvě
  if (allByAgreement) {
    resultDiv.innerHTML = `
      <div class="price-result-card" style="text-align: center;">
        <h3>${item.model}</h3>
        <p style="font-size: 1.05rem; color: var(--text); margin-bottom: 16px;">
          ${t.byAgreementText}
          <a href="tel:+420778449232" style="color: var(--primary-dark); font-weight: 700;">+420 778 449 232</a>
          (<a href="mailto:iponfix@gmail.com" style="color: var(--primary-dark); font-weight: 700;">iponfix@gmail.com</a>).
        </p>
        <a href="#rychly-kontakt" class="btn-primary" style="display: inline-block; padding: 10px 20px; text-decoration: none;">
          ${t.byAgreement} →
        </a>
      </div>
    `;
    return;
  }

  // Pomocná funkce: pokud je hodnota "Po domluvě", vycentruje ji a udělá z ní odkaz na formulář
  function renderPriceItem(label, value) {
    if (value === "Po domluvě") {
      return `
        <a href="#rychly-kontakt" class="price-result-item" style="grid-column: 1 / -1; text-align: center; text-decoration: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;">
          <span>${label}</span>
          <strong style="color: var(--primary-dark);">${t.byAgreement} →</strong>
        </a>
      `;
    }
    return `
      <div class="price-result-item">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
    `;
  }

  resultDiv.innerHTML = `
    <div class="price-result-card">
      <h3>${item.model}</h3>
      <div class="price-result-grid">
        ${renderPriceItem(t.display, item.display)}
        ${renderPriceItem(t.battery, item.battery)}
        ${renderPriceItem(t.back, item.back)}
        ${renderPriceItem(t.connector, item.connector)}
        ${renderPriceItem(t.other, item.other)}
      </div>
    </div>
  `;
}

  }

  resultDiv.innerHTML = `
    <div class="price-result-card">
      <h3>${item.model}</h3>
      <div class="price-result-grid">
        <div class="price-result-item">
          <span>${t.display}</span>
          <strong>${translateVal(item.display)}</strong>
        </div>
        <div class="price-result-item">
          <span>${t.battery}</span>
          <strong>${translateVal(item.battery)}</strong>
        </div>
        <div class="price-result-item">
          <span>${t.back}</span>
          <strong>${translateVal(item.back)}</strong>
        </div>
        <div class="price-result-item">
          <span>${t.connector}</span>
          <strong>${translateVal(item.connector)}</strong>
        </div>
        <div class="price-result-item">
          <span>${t.other}</span>
          <strong>${translateVal(item.other)}</strong>
        </div>
      </div>
    </div>
  `;
}

// ===== POPTÁVKOVÝ FORMULÁŘ (KASKÁDA + VLASTNÍ TEXTOVÉ OKNO) =====
function onFormBrandChange(brand) {
  const modelSelect = document.getElementById('form-model');
  const customGroup = document.getElementById('custom-device-group');
  const customInput = document.getElementById('custom-device');

  customGroup.style.display = 'none';
  customInput.required = false;
  customInput.value = '';

  if (!brand || !priceData[brand]) {
    modelSelect.disabled = true;
    modelSelect.innerHTML = `<option value="">${i18n[currentLang].selectBrandFirst}</option>`;
    return;
  }

  const models = priceData[brand];
  modelSelect.disabled = false;
  modelSelect.innerHTML =
    `<option value="">${i18n[currentLang].selectModel}</option>` +
    models.map(item => `<option value="${item.model}">${item.model}</option>`).join('');

  if (models.length === 1) {
    modelSelect.value = models[0].model;
    onFormModelChange(models[0].model);
  }
}

function onFormModelChange(modelVal) {
  const customGroup = document.getElementById('custom-device-group');
  const customInput = document.getElementById('custom-device');

  if (
    modelVal.includes('Jiné') ||
    modelVal.includes('Ostatní') ||
    modelVal.includes('Všechny modely')
  ) {
    customGroup.style.display = 'block';
    customInput.required = true;
  } else {
    customGroup.style.display = 'none';
    customInput.required = false;
    customInput.value = '';
  }
}

// FAQ rozklikávání
function toggleFaq(btn) {
  btn.parentElement.classList.toggle('open');
}

// Přepínač jazyků (CZ / EN / UA) pro celou stránku
function setLang(lang, btn) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('[data-' + lang + ']').forEach(el => {
    el.innerHTML = el.getAttribute('data-' + lang);
  });

  document.querySelectorAll('[data-placeholder-' + lang + ']').forEach(el => {
    el.placeholder = el.getAttribute('data-placeholder-' + lang);
  });

  const brand = document.getElementById('select-brand').value;
  const modelIdx = document.getElementById('select-model').value;
  if (!brand) {
    document.getElementById('select-model').innerHTML = `<option value="">${i18n[lang].selectBrandFirst}</option>`;
  } else if (modelIdx !== '') {
    onModelChange(modelIdx);
  }

  const formBrand = document.getElementById('form-brand').value;
  if (!formBrand) {
    document.getElementById('form-model').innerHTML = `<option value="">${i18n[lang].selectBrandFirst}</option>`;
  }
}
