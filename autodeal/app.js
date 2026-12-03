// AutoDeal Pro – Live-Rechner (Verkaufsseite). Rechenlogik: calc.js (identisch zur App, getestet).
import { calculateDeal, compareTaxModes, formatEur, formatPct } from "./calc.js";

const ORDER_EMAIL = "maxbeeken@beekenwebengineering.com";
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

function wireOrderLinks() {
  for (const link of document.querySelectorAll("[data-order]")) {
    const plan = link.dataset.order;
    const body = [
      "Guten Tag Herr Beeken,",
      "",
      `ich möchte AutoDeal Pro ${plan} bestellen (Kauf auf Rechnung).`,
      "",
      "Firma:",
      "Ansprechpartner:",
      "Rechnungsadresse:",
      "E-Mail für den Zugang:",
      "",
      "Viele Grüße",
    ].join("\n");
    const params = new URLSearchParams({ subject: `Bestellung AutoDeal Pro ${plan}`, body });
    link.href = `mailto:${ORDER_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
  }
}

form.addEventListener("input", render);
form.addEventListener("change", render);
form.addEventListener("submit", (e) => e.preventDefault());
wireOrderLinks();
render();
