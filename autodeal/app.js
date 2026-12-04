// AutoDeal Pro – Live-Rechner (Verkaufsseite). Rechenlogik: calc.js (identisch zur App, getestet).
import { calculateDeal, compareTaxModes, formatEur, formatPct } from "./calc.js";

const form = document.getElementById("calc-form");
const $ = (id) => document.getElementById(id);

const VERDICT = {
  go: { label: "Kaufen", cls: "go" },
  check: { label: "Nachverhandeln", cls: "check" },
  stop: { label: "Stehen lassen", cls: "stop" },
};
const TAX_HINT = {
  margin: "Differenzbesteuerung (§ 25a UStG)",
  standard: "Regelbesteuerung (19 % USt)",
  none: "Ohne USt (Privat / Kleinunternehmer)",
};

/** "10.000" → 10000 · "1.234,56" → 1234.56 · "12,5" → 12.5 (wie src/lib/calc/form.ts) */
function parseDecimal(raw) {
  const s = String(raw).replace(/[\s €%]/g, "");
  if (s === "" || !/^[\d.,]+$/.test(s)) return Number.NaN;
  let n;
  if (s.includes(",") && s.includes(".")) {
    n = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  } else if (s.includes(",")) {
    if ((s.match(/,/g) || []).length > 1) return Number.NaN;
    n = s.replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
    n = s.replace(/\./g, "");
  } else {
    if ((s.match(/\./g) || []).length > 1) return Number.NaN;
    n = s;
  }
  const v = Number(n);
  return Number.isFinite(v) ? Math.round(v * 100) / 100 : Number.NaN;
}

const num = (name, { optional = true } = {}) => {
  const raw = form.elements[name].value;
  if (optional && raw.trim() === "") return 0;
  return parseDecimal(raw);
};

function readInput() {
  const vatIncluded = form.elements.vatIncluded.checked;
  const costs = [
    ["aufbereitung", "cost_aufbereitung"],
    ["tuev", "cost_tuev"],
    ["reifen", "cost_reifen"],
    ["sonstiges", "cost_sonstiges"],
  ].map(([category, field], i) => ({ id: `c${i}`, category, label: "", amount: num(field), vatIncluded }));

  const input = {
    purchasePrice: num("purchasePrice", { optional: false }),
    purchaseSource: form.elements.purchaseSource.value,
    expectedSalePrice: num("expectedSalePrice", { optional: false }),
    taxMode: form.querySelector('input[name="taxMode"]:checked').value,
    costs,
    holdingDays: Math.round(num("holdingDays")),
    dailyHoldingCost: num("dailyHoldingCost"),
    financingRatePct: num("financingRatePct"),
    targetProfit: num("targetProfit"),
    targetRoiPct: 10,
  };

  const invalid = [input.purchasePrice, input.expectedSalePrice, input.holdingDays, input.dailyHoldingCost, input.financingRatePct, input.targetProfit, ...costs.map((c) => c.amount)].some(
    (v) => !Number.isFinite(v) || v < 0 || v > 10_000_000,
  );
  if (invalid || input.purchasePrice <= 0) return { error: "Bitte nur positive Zahlen eingeben (z. B. 12.500 oder 12500)." };
  if (input.holdingDays > 730 || input.financingRatePct > 30) return { error: "Standzeit max. 730 Tage, Zins max. 30 %." };
  return { input };
}

function syncTaxModes() {
  const vatPurchase = form.elements.purchaseSource.value === "vat_business";
  const margin = form.querySelector('input[name="taxMode"][value="margin"]');
  margin.disabled = vatPurchase;
  if (vatPurchase && margin.checked) form.querySelector('input[name="taxMode"][value="standard"]').checked = true;
  $("tax-hint").textContent = TAX_HINT[form.querySelector('input[name="taxMode"]:checked').value];
}

function render() {
  syncTaxModes();
  const { input, error } = readInput();
  const errorBox = $("form-error");
  $("result").classList.toggle("is-stale", Boolean(error));
  errorBox.hidden = !error;
  if (error) {
    errorBox.textContent = error;
    return;
  }

  const r = calculateDeal(input);
  const c = compareTaxModes(input);
  const v = VERDICT[r.verdict];

  $("verdict").dataset.verdict = v.cls;
  $("verdict-light").dataset.verdict = v.cls;
  $("verdict-label").textContent = v.label;
  $("verdict-reason").textContent = r.verdictReasons.join(" ");
  $("profit").textContent = formatEur(r.profit);
  $("profit").classList.toggle("negative", r.profit < 0);
  $("roi").textContent = `Rendite ${formatPct(r.roiPct)}${r.annualizedRoiPct !== null ? ` · p. a. ${formatPct(r.annualizedRoiPct)}` : ""}`;

  $("l-revenue").textContent = formatEur(r.revenueGross);
  $("l-vat-label").textContent =
    r.marginGross !== null ? `− USt auf Marge (§ 25a: ${formatEur(Math.max(0, r.marginGross))})` : "− Umsatzsteuer";
  $("l-vat").textContent = formatEur(r.outputVat);
  $("l-net").textContent = formatEur(r.revenueNet);
  $("l-purchase").textContent = formatEur(r.purchaseCost);
  $("l-costs").textContent = formatEur(r.costsEffective);
  $("l-holding").textContent = formatEur(r.holdingCost);
  $("l-profit").textContent = formatEur(r.profit);
  $("k-be").textContent = formatEur(r.breakEvenSalePrice);
  $("k-max").textContent = formatEur(r.maxPurchasePrice);
  $("k-max-hint").textContent = `für ${formatEur(input.targetProfit)} Gewinn`;

  shareText =
    `Ankauf ${formatEur(input.purchasePrice)} · Verkauf ${formatEur(input.expectedSalePrice)} → Nettogewinn ${formatEur(r.profit)} (${v.label}). ` +
    `Ankaufslimit für ${formatEur(input.targetProfit)} Gewinn: ${formatEur(r.maxPurchasePrice)}. Rechnung ansehen und selbst anpassen, mit § 25a und kostenlos: ${shareLink()}`;
  $("share-result").href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const compareBox = $("compare");
  compareBox.hidden = !c.margin;
  if (c.margin) {
    $("c-margin").textContent = formatEur(c.margin.profit);
    $("c-standard").textContent = formatEur(c.standard.profit);
    const adv = c.marginAdvantage;
    $("c-note").textContent =
      adv > 0 ? `Differenzbesteuerung bringt Ihnen ${formatEur(adv)} mehr.` : adv < 0 ? `Regelbesteuerung wäre um ${formatEur(-adv)} günstiger.` : "Beide Varianten ergeben denselben Gewinn.";
  }

  const list = $("warnings");
  list.replaceChildren(
    ...r.warnings.map((w) => {
      const li = document.createElement("li");
      li.textContent = w;
      return li;
    }),
  );
}

const ORDER_ENDPOINT = "https://formspree.io/f/xaqzwzja";
const SHARE_URL = "https://beekenwebengineering.com/autodeal/";
let shareText = "";

/** Kurze URL-Parameter ↔ Formularfelder. Ein Link wie ?ek=15000&vk=18900#rechner öffnet den Rechner vorausgefüllt. */
const URL_FIELDS = {
  ek: "purchasePrice",
  vk: "expectedSalePrice",
  aufb: "cost_aufbereitung",
  tuev: "cost_tuev",
  reifen: "cost_reifen",
  sonst: "cost_sonstiges",
  tage: "holdingDays",
  kt: "dailyHoldingCost",
  zins: "financingRatePct",
  ziel: "targetProfit",
};

/** Übernimmt gültige Werte aus der Adresszeile ins Formular; Ungültiges wird still ignoriert (Standardwert bleibt). */
function applyUrlParams() {
  const q = new URLSearchParams(window.location.search);
  for (const [key, field] of Object.entries(URL_FIELDS)) {
    const raw = q.get(key);
    if (raw === null) continue;
    const v = parseDecimal(raw);
    if (Number.isFinite(v) && v >= 0 && v <= 10_000_000) form.elements[field].value = String(v).replace(".", ",");
  }
  const source = q.get("quelle");
  if (source && [...form.elements.purchaseSource.options].some((o) => o.value === source)) form.elements.purchaseSource.value = source;
  const mode = [...form.querySelectorAll('input[name="taxMode"]')].find((r) => r.value === q.get("st"));
  if (mode) mode.checked = true;
  const vat = q.get("ust");
  if (vat === "0" || vat === "1") form.elements.vatIncluded.checked = vat === "1";
}

/** Link auf genau diese Rechnung – nur Felder, die vom Standard abweichen, damit er kurz bleibt. */
function shareLink() {
  const f = form.elements;
  const q = new URLSearchParams();
  for (const [key, field] of Object.entries(URL_FIELDS)) {
    const raw = f[field].value.trim();
    const v = raw === "" ? 0 : parseDecimal(raw); // leeres Kostenfeld zählt im Rechner als 0
    if (Number.isFinite(v) && v !== parseDecimal(f[field].defaultValue)) q.set(key, String(v));
  }
  const defaultSource = [...f.purchaseSource.options].find((o) => o.defaultSelected)?.value ?? f.purchaseSource.options[0].value;
  if (f.purchaseSource.value !== defaultSource) q.set("quelle", f.purchaseSource.value);
  const mode = form.querySelector('input[name="taxMode"]:checked');
  if (!mode.defaultChecked) q.set("st", mode.value);
  if (f.vatIncluded.checked !== f.vatIncluded.defaultChecked) q.set("ust", f.vatIncluded.checked ? "1" : "0");
  const query = q.toString();
  return query ? `${SHARE_URL}?${query}#rechner` : SHARE_URL;
}

/** Ergebnis teilen: am Handy das native Teilen-Menü, sonst WhatsApp (Link wird in render() aktualisiert). */
function wireShare() {
  const link = $("share-result");
  if (!link) return;
  link.addEventListener("click", async (event) => {
    if (!navigator.share || !shareText) return;
    event.preventDefault();
    try {
      await navigator.share({ title: "AutoDeal Pro – Kalkulation", text: shareText });
    } catch {
      /* Abbruch durch Nutzer – nichts zu tun */
    }
  });
}

/** Bestellformular: Paket-Vorauswahl über die Preis-Buttons, Rückruf braucht Telefon, Versand per Formspree. */
function wireOrderForm() {
  const orderForm = $("order-form");
  if (!orderForm) return;
  const submit = $("order-submit");
  const tel = $("order-tel");
  const telFlag = $("tel-flag");
  const errorBox = $("order-error");
  const success = $("order-success");
  const selected = () => orderForm.querySelector('input[name="paket"]:checked');

  const sync = () => {
    const isCallback = selected()?.dataset.plan === "rueckruf";
    tel.required = isCallback;
    telFlag.textContent = isCallback ? "(für den Rückruf)" : "(optional)";
    submit.textContent = isCallback ? "Rückruf anfordern" : "Bestellung anfragen";
  };

  for (const link of document.querySelectorAll("[data-plan]:not(input)")) {
    link.addEventListener("click", () => {
      const radio = orderForm.querySelector(`input[name="paket"][data-plan="${link.dataset.plan}"]`);
      if (radio) radio.checked = true;
      sync();
    });
  }
  orderForm.addEventListener("change", sync);

  orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!orderForm.checkValidity()) {
      orderForm.reportValidity();
      return;
    }
    errorBox.hidden = true;
    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");
    const label = submit.textContent;
    submit.textContent = "Wird gesendet …";

    const data = new FormData(orderForm);
    const paket = String(data.get("paket") ?? "");
    const firma = String(data.get("firma") ?? "").trim();
    data.set("_subject", `AutoDeal Pro – ${paket.split(" – ")[0]} – ${firma}`.slice(0, 150));

    try {
      const res = await fetch(ORDER_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const isCallback = selected()?.dataset.plan === "rueckruf";
      $("order-success-text").textContent = isCallback
        ? "Wir rufen Sie spätestens am nächsten Werktag an."
        : `Wir melden uns spätestens am nächsten Werktag mit Zugang und Rechnung an ${String(data.get("email"))}.`;
      orderForm.hidden = true;
      success.hidden = false;
      success.focus();
    } catch {
      errorBox.hidden = false;
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.textContent = label;
    }
  });

  sync();
}

form.addEventListener("input", render);
form.addEventListener("change", render);
form.addEventListener("submit", (e) => e.preventDefault());
applyUrlParams();
wireOrderForm();
wireShare();
render();
