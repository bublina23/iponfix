// ===== 1. DATA PRO CENÍK A FORMULÁŘ =====
const phoneData = {
  apple: {
    name: "Apple (iPhone)",
    models: {
      "iPhone 15 Pro": { display: "6 500 Kč", battery: "2 200 Kč", back: "3 500 Kč", port: "Po domluvě" },
      "iPhone 15": { display: "5 200 Kč", battery: "1 900 Kč", back: "2 800 Kč", port: "Po domluvě" },
      "iPhone 14 Pro": { display: "5 500 Kč", battery: "1 800 Kč", back: "2 900 Kč", port: "Po domluvě" },
      "iPhone 14": { display: "3 800 Kč", battery: "1 500 Kč", back: "2 200 Kč", port: "Po domluvě" },
      "iPhone 13 Pro": { display: "4 200 Kč", battery: "1 400 Kč", back: "2 400 Kč", port: "Po domluvě" },
      "iPhone 13": { display: "2 900 Kč", battery: "1 200 Kč", back: "1 900 Kč", port: "Po domluvě" },
      "iPhone 12 / 12 Pro": { display: "2 400 Kč", battery: "1 100 Kč", back: "1 600 Kč", port: "Po domluvě" },
      "iPhone 11": { display: "1 600 Kč", battery: "900 Kč", back: "1 300 Kč", port: "Po domluvě" },
      "iPhone SE (2020/2022)": { display: "1 200 Kč", battery: "800 Kč", back: "Po domluvě", port: "Po domluvě" },
      "Jiný model iPhone": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" }
    }
  },
  samsung: {
    name: "Samsung",
    models: {
      "Galaxy S24 / S24 Ultra": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Galaxy S23 / S23 Ultra": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Galaxy S22 / S22 Ultra": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Galaxy A54 / A55": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Galaxy A52 / A53": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Jiný model Samsung": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" }
    }
  },
  xiaomi: {
    name: "Xiaomi",
    models: {
      "Redmi Note 13 / Pro": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Redmi Note 12 / Pro": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Xiaomi 13 / 14": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Jiný model Xiaomi": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" }
    }
  },
  motorola: {
    name: "Motorola",
    models: {
      "Motorola Edge": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Motorola Moto G": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Jiný model Motorola": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" }
    }
  },
  huawei: {
    name: "Huawei",
    models: {
      "Huawei P / Nova": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Jiný model Huawei": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" }
    }
  },
  honor: {
    name: "Honor",
    models: {
      "Honor 90 / 200": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Honor Magic": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" },
      "Jiný model Honor": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" }
    }
  },
  jine: {
    name: "Jiné značky",
    models: {
      "Jiná značka / model": { display: "Po domluvě", battery: "Po domluvě", back: "Po domluvě", port: "Po domluvě" }
    }
  }
};

// ===== 2. PŘEPÍNÁNÍ JAZYKŮ =====
let currentLang = "cs";

function setLang(lang, btn) {
  currentLang = lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  document.querySelectorAll("[data-" + lang + "]").forEach((el) => {
    el.innerHTML = el.getAttribute("data-" + lang);
  });

  document.querySelectorAll("[data-placeholder-" + lang + "]").forEach((el) => {
    el.placeholder = el.getAttribute("data-placeholder-" + lang);
  });
}

// ===== 3. CENÍK (KASKÁDOVÝ VÝBĚR) =====
function onBrandChange(brand) {
  const modelSelect = document.getElementById("select-model");
  const resultDiv = document.getElementById("price-result");

  resultDiv.innerHTML = "";
  modelSelect.innerHTML = "";

  if (!brand || !phoneData[brand]) {
    modelSelect.disabled = true;
    modelSelect.innerHTML = '<option value="">— Nejprve vyberte značku —</option>';
    return;
  }

  modelSelect.disabled = false;
  modelSelect.innerHTML = '<option value="">— Vyberte model —</option>';

  Object.keys(phoneData[brand].models).forEach((model) => {
    const opt = document.createElement("option");
    opt.value = model;
    opt.textContent = model;
    modelSelect.appendChild(opt);
  });
}

function onModelChange(model) {
  const brand = document.getElementById("select-brand").value;
  const resultDiv = document.getElementById("price-result");

  if (!brand || !model || !phoneData[brand] || !phoneData[brand].models[model]) {
    resultDiv.innerHTML = "";
    return;
  }

  const prices = phoneData[brand].models[model];
  const makeLink = (val) =>
    val === "Po domluvě"
      ? `<a href="#rychly-kontakt" style="color:#0284c7; font-weight:600; text-decoration:underline;">Po domluvě</a>`
      : `<strong>${val}</strong>`;

  resultDiv.innerHTML = `
    <div class="card" style="margin-top: 24px; max-width: 680px; margin-left: auto; margin-right: auto;">
      <h3 style="margin-bottom: 14px; text-align: center;">${phoneData[brand].name} – ${model}</h3>
      <div style="display: grid; grid-template-columns: 1fr auto; gap: 10px 20px; font-size: 1rem;">
        <div>Výměna displeje</div><div>${makeLink(prices.display)}</div>
        <div>Výměna baterie</div><div>${makeLink(prices.battery)}</div>
        <div>Výměna zadního skla</div><div>${makeLink(prices.back)}</div>
        <div>Nabíjecí konektor</div><div>${makeLink(prices.port)}</div>
      </div>
      <p style="margin-top: 16px; font-size: 0.9rem; color: #64748b; text-align: center;">
        Ceny jsou orientační. Přesnou cenu potvrdím po upřesnění závady.
      </p>
    </div>
  `;
}

// ===== 4. FORMULÁŘ =====
function onFormBrandChange(brand) {
  const modelSelect = document.getElementById("form-model");
  const customGroup = document.getElementById("custom-device-group");
  const customInput = document.getElementById("custom-device");

  modelSelect.innerHTML = "";
  customGroup.style.display = "none";
  customInput.required = false;

  if (!brand || !phoneData[brand]) {
    modelSelect.disabled = true;
    modelSelect.innerHTML = '<option value="">— Nejprve vyberte značku —</option>';
    return;
  }

  modelSelect.disabled = false;
  modelSelect.innerHTML = '<option value="">— Vyberte model —</option>';

  Object.keys(phoneData[brand].models).forEach((model) => {
    const opt = document.createElement("option");
    opt.value = model;
    opt.textContent = model;
    modelSelect.appendChild(opt);
  });

  if (brand === "jine") {
    modelSelect.value = "Jiná značka / model";
    customGroup.style.display = "block";
    customInput.required = true;
  }
}

function onFormModelChange(model) {
  const customGroup = document.getElementById("custom-device-group");
  const customInput = document.getElementById("custom-device");

  if ((model && model.toLowerCase().includes("jiný")) || model === "Jiná značka / model") {
    customGroup.style.display = "block";
    customInput.required = true;
  } else {
    customGroup.style.display = "none";
    customInput.required = false;
  }
}

// ===== 5. FAQ =====
function toggleFaq(btn) {
  const item = btn.parentElement;
  const answer = item.querySelector(".faq-a");
  const sign = btn.querySelector("span:last-child");

  const isOpen = answer.style.display === "block";
  answer.style.display = isOpen ? "none" : "block";
  if (sign) sign.textContent = isOpen ? "+" : "−";
}

// ===== 6. POSOUVACÍ OPRAVY (8 DVOJPOLÍČEK, 4 TEČKY + MODAL S ŠIPKAMI) =====
let currentModalIndex = 0;

function goToGallerySlide(index) {
  const track = document.getElementById("galleryTrack");
  if (!track) return;
  const maxScroll = track.scrollWidth - track.clientWidth;
  const targetScroll = (maxScroll / 3) * index;
  track.scrollTo({ left: targetScroll, behavior: "smooth" });
}

function updateGalleryDots() {
  const track = document.getElementById("galleryTrack");
  const dots = document.querySelectorAll(".gallery-dot");
  if (!track || dots.length === 0) return;

  const maxScroll = track.scrollWidth - track.clientWidth;
  const progress = maxScroll > 0 ? track.scrollLeft / maxScroll : 0;
  const activeIndex = Math.round(progress * (dots.length - 1));

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === activeIndex);
  });
}

function showModalSlide(index) {
  const cards = document.querySelectorAll(".gallery-pair");
  if (!cards.length) return;

  currentModalIndex = (index + cards.length) % cards.length;
  const card = cards[currentModalIndex];

  document.getElementById("modalTitle").innerText = card.querySelector(".pair-title").innerText;
  document.getElementById("modalImages").innerHTML = card.querySelector(".pair-images").innerHTML;

  const descEl = card.querySelector(".pair-desc");
  const modalDesc = document.getElementById("modalDesc");
  if (modalDesc) {
    modalDesc.innerText = descEl ? descEl.innerText : "";
  }
}

function openGalleryModal(card) {
  const cards = Array.from(document.querySelectorAll(".gallery-pair"));
  currentModalIndex = cards.indexOf(card);
  showModalSlide(currentModalIndex);
  document.getElementById("galleryModal").classList.add("open");
}

function changeModalSlide(direction) {
  showModalSlide(currentModalIndex + direction);
}

function closeGalleryModal(event) {
  const modal = document.getElementById("galleryModal");
  if (!event || event.target === modal) {
    modal.classList.remove("open");
  }
}

document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("galleryModal");
  if (!modal || !modal.classList.contains("open")) return;
  if (e.key === "ArrowLeft") changeModalSlide(-1);
  if (e.key === "ArrowRight") changeModalSlide(1);
  if (e.key === "Escape") closeGalleryModal();
});
