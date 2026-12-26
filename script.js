const priceData = {
  apple: [
    { model: "iPhone 16 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 16 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 16 Plus", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 16", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15 Plus", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 15", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14 Plus", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 14", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 13 mini", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 12 mini", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 11 Pro Max", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 11 Pro", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone 11", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone XS Max", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone XS", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone XR", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone X", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone SE (2022)", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "iPhone SE (2020)", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Jiné / Další modely Apple", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", other: "Po domluvě" }
  ],
  samsung: [
    { model: "Galaxy S24 Ultra", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S24+ / S24", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S23 Ultra", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S23+ / S23 / S23 FE", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S22 Ultra / S22+ / S22", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S21 Ultra / S21+ / S21 / S21 FE", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy S20 / S20 FE / S10", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A55 / A54 / A53", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A35 / A34 / A33", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A25 / A24 / A23", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A15 / A14 / A13", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Galaxy A52 / A52s / A51", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Jiné / Další modely Samsung", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", other: "Po domluvě" }
  ],
  xiaomi: [
    { model: "Xiaomi 14 / 14 Ultra / 13 / 13T", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Xiaomi 12 / 12T / 11T / 11 Lite", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 13 Pro+ / 13 Pro / 13", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 12 Pro / 12 / 12S", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 11 Pro / 11 / 11S", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Redmi Note 10 Pro / 10 / 9", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Redmi 13C / 12 / 12C / A2 / A3", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "POCO X6 Pro / X6 / X5 Pro / X5", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "POCO F5 / F4 / F3 / M6 Pro / M5", display: "— Kč", battery: "— Kč", back: "— Kč", other: "Po domluvě" },
    { model: "Jiné / Další modely Xiaomi", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", other: "Po domluvě" }
  ],
  motorola: [
    { model: "Všechny modely Motorola", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", other: "Po domluvě" }
  ],
  huawei: [
    { model: "Všechny modely Huawei", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", other: "Po domluvě" }
  ],
  honor: [
    { model: "Všechny modely Honor", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", other: "Po domluvě" }
  ],
  jine: [
    { model: "Ostatní značky a modely", display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", other: "Po domluvě" }
  ]
};

function onBrandChange(brand) {
  const modelSelect = document.getElementById('select-model');
  const resultDiv = document.getElementById('price-result');
  resultDiv.innerHTML = '';

  if (!brand || !priceData[brand]) {
    modelSelect.disabled = true;
    modelSelect.innerHTML = '<option value="">— Nejprve vyberte značku —</option>';
    return;
  }

  const models = priceData[brand];
  modelSelect.disabled = false;
  modelSelect.innerHTML =
    '<option value="">— Vyberte model —</option>' +
    models.map((item, idx) => `<option value="${idx}">${item.model}</option>`).join('');

  // Pokud má značka jen jednu možnost (Motorola, Huawei, Honor, Jiné), rovnou ji vybereme a ukážeme cenu
  if (models.length === 1) {
    modelSelect.value = '0';
    onModelChange('0');
  }
}

function onModelChange(modelIndex) {
  const brand = document.getElementById('select-brand').value;
  const resultDiv = document.getElementById('price-result');

  if (!brand || modelIndex === '') {
    resultDiv.innerHTML = '';
    return;
  }

  const item = priceData[brand][modelIndex];
  const allByAgreement =
    item.display === "Po domluvě" &&
    item.battery === "Po domluvě" &&
    item.back === "Po domluvě" &&
    item.other === "Po domluvě";

  if (allByAgreement) {
    resultDiv.innerHTML = `
      <div class="price-result-card" style="text-align: center;">
        <h3>${item.model}</h3>
        <p style="font-size: 1.05rem; color: var(--text);">
          Cena opravy je <strong>po domluvě</strong>. Zavolejte nebo napište na
          <a href="tel:+420778449232" style="color: var(--primary-dark); font-weight: 700;">+420 778 449 232</a>
          (nebo na <a href="mailto:iponfix@gmail.com" style="color: var(--primary-dark); font-weight: 700;">iponfix@gmail.com</a>).
        </p>
      </div>
    `;
    return;
  }

  resultDiv.innerHTML = `
    <div class="price-result-card">
      <h3>${item.model}</h3>
      <div class="price-result-grid">
        <div class="price-result-item">
          <span>Displej</span>
          <strong>${item.display}</strong>
        </div>
        <div class="price-result-item">
          <span>Baterie</span>
          <strong>${item.battery}</strong>
        </div>
        <div class="price-result-item">
          <span>Zadní sklo</span>
          <strong>${item.back}</strong>
        </div>
        <div class="price-result-item">
          <span>Jiné opravy</span>
          <strong>${item.other}</strong>
        </div>
      </div>
    </div>
  `;
}

// FAQ rozklikávání
function toggleFaq(btn) {
  btn.parentElement.classList.toggle('open');
}

// Poptávkový formulář
function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('form-msg').style.display = 'block';
}

// Přepínač jazyků (CZ / EN / UA)
function setLang(lang, btn) {
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('[data-' + lang + ']').forEach(el => {
    el.innerHTML = el.getAttribute('data-' + lang);
  });
}
