// AutoDeal Pro – Margenrechnung (§ 25a UStG). Automatisch aus src/lib/money.ts + src/lib/calc/margin.ts erzeugt – nicht von Hand ändern.
/** Deutscher Regelsteuersatz (§ 12 Abs. 1 UStG). */
export const VAT_RATE = 0.19;
export const VAT_FACTOR = 1 + VAT_RATE;

/** Rundet kaufmännisch auf Cent. */
export function roundCents(value        )         {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Netto aus Brutto (19 %). */
export function netFromGross(gross        )         {
  return gross / VAT_FACTOR;
}

/** Enthaltene USt in einem Bruttobetrag. */
export function vatInGross(gross        )         {
  return gross - netFromGross(gross);
}

const eurFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const eurWholeFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const pctFormatter = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatEur(value        )         {
  return eurFormatter.format(value);
}

export function formatEurWhole(value        )         {
  return eurWholeFormatter.format(value);
}

export function formatPct(value        )         {
  return `${pctFormatter.format(value)} %`;
}


                                                                             

                                              

                             
                   
                       
                                      
                    
                     
                                                                                       
                             
                                                       
                       
                           
                     
                                                                          
                         
                        
                       
                        
                      
                    
                 
                 
                                  
                             
                                                                          
                           
                   
                           
                     
 

                       
                    
                     
                             
                       
                           
                     
                         
                        
                       
                        
                      
                    
                 
 

const OUTPUT_VAT_SHARE = (VAT_FACTOR - 1) / VAT_FACTOR; // 19/119

/** Vorsteuer aus dem Ankauf ist nur bei Regelbesteuerung und USt-Rechnung abziehbar. */
function purchaseVatDeductible(taxMode         , source                )          {
  return taxMode === "standard" && source === "vat_business";
}

function sumCosts(costs                     , deductVat         ) {
  return costs.reduce(
    (acc, item) => {
      const net = item.vatIncluded ? netFromGross(item.amount) : item.amount;
      const effective = deductVat ? net : item.amount;
      return {
        gross: acc.gross + item.amount,
        effective: acc.effective + effective,
        inputVat: acc.inputVat + (item.amount - effective),
      };
    },
    { gross: 0, effective: 0, inputVat: 0 },
  );
}

/**
 * Kernrechnung ohne Rundung, damit Break-even und Ankaufslimit exakt
 * aus denselben Formeln abgeleitet werden können.
 */
function computeCore(input           , purchasePrice        , salePrice        )              {
  const { taxMode, purchaseSource } = input;

  let outputVat = 0;
  let marginGross                = null;
  if (taxMode === "margin") {
    // § 25a Abs. 3 UStG: Bemessung nach der Differenz Verkaufspreis − Einkaufspreis.
    // Nebenkosten nach dem Erwerb (Reparaturen etc.) mindern die Differenz NICHT
    // (Abschn. 25a.1 Abs. 8 UStAE). Negative Differenz → keine USt, kein Verlustvortrag.
    marginGross = salePrice - purchasePrice;
    outputVat = Math.max(0, marginGross) * OUTPUT_VAT_SHARE;
  } else if (taxMode === "standard") {
    outputVat = salePrice * OUTPUT_VAT_SHARE;
  }
  const revenueNet = salePrice - outputVat;

  const deductPurchaseVat = purchaseVatDeductible(taxMode, purchaseSource);
  const purchaseCost = deductPurchaseVat ? netFromGross(purchasePrice) : purchasePrice;
  const inputVatPurchase = purchasePrice - purchaseCost;

  // Vorsteuer auf Werkstattrechnungen ist bei § 25a UND Regelbesteuerung abziehbar,
  // nur nicht ohne USt-Registrierung (Privat / Kleinunternehmer).
  const costs = sumCosts(input.costs, taxMode !== "none");

  const standingCost = input.holdingDays * input.dailyHoldingCost;
  const financingCost =
    purchaseCost * (input.financingRatePct / 100) * (input.holdingDays / 365);
  const holdingCost = standingCost + financingCost;

  const totalCost = purchaseCost + costs.effective + holdingCost;
  const profit = revenueNet - totalCost;

  return {
    outputVat,
    revenueNet,
    marginGross,
    purchaseCost,
    inputVatPurchase,
    costsGross: costs.gross,
    costsEffective: costs.effective,
    inputVatCosts: costs.inputVat,
    standingCost,
    financingCost,
    holdingCost,
    totalCost,
    profit,
  };
}

/**
 * Gewinn ist im relevanten Bereich linear im Verkaufspreis (bei § 25a ab
 * Verkaufspreis ≥ Einkaufspreis). Zwei Stützstellen ergeben die exakte Nullstelle.
 */
function solveBreakEvenSalePrice(input           )         {
  const p = input.purchasePrice;
  const step = 1000;
  const atP = computeCore(input, p, p).profit;
  const slope = (computeCore(input, p, p + step).profit - atP) / step;
  if (input.taxMode === "margin") {
    return p + -atP / slope;
  }
  const at0 = computeCore(input, p, 0).profit;
  return -at0 / slope;
}

/**
 * Gewinn fällt linear mit dem Ankaufspreis (bei § 25a im Bereich Ankauf ≤ Verkauf,
 * der für Zielgewinn ≥ 0 immer gilt). Liefert das Ankaufslimit für den Zielgewinn.
 */
function solveMaxPurchasePrice(input           )         {
  const s = input.expectedSalePrice;
  const step = Math.min(1000, Math.max(s, 1));
  const at0 = computeCore(input, 0, s).profit;
  const slope = (computeCore(input, step, s).profit - at0) / step;
  if (slope >= 0) return 0;
  // profit(P) = at0 + slope·P ≥ Ziel  ⇔  P ≤ (at0 − Ziel) / −slope
  return Math.max(0, (at0 - input.targetProfit) / -slope);
}

function judge(input           , profit        , roiPct        ) {
  const reasons           = [];
  if (profit <= 0) {
    reasons.push("Der Deal erwirtschaftet keinen Gewinn.");
    return { verdict: "stop"         , reasons };
  }
  const profitOk = profit >= input.targetProfit;
  const roiOk = roiPct >= input.targetRoiPct;
  if (profitOk && roiOk) {
    reasons.push("Zielgewinn und Zielrendite werden erreicht.");
    return { verdict: "go"         , reasons };
  }
  if (!profitOk) reasons.push("Gewinn liegt unter Ihrem Zielgewinn.");
  if (!roiOk) reasons.push("Rendite liegt unter Ihrer Zielrendite.");
  return { verdict: "check"         , reasons };
}

function collectWarnings(input           )           {
  const warnings           = [];
  if (input.taxMode === "margin" && input.expectedSalePrice < input.purchasePrice) {
    warnings.push(
      "Verkauf unter Einkaufspreis: Bei § 25a fällt keine USt an, der Verlust kann aber nicht mit Gewinnen anderer Fahrzeuge verrechnet werden (Einzeldifferenz).",
    );
  }
  if (input.taxMode === "standard" && input.purchaseSource !== "vat_business") {
    warnings.push(
      "Regelbesteuerung nach Ankauf ohne USt-Rechnung: Sie zahlen 19 % USt auf den vollen Verkaufspreis ohne Vorsteuer aus dem Ankauf. Prüfen Sie die Differenzbesteuerung (§ 25a UStG).",
    );
  }
  if (input.taxMode === "none") {
    warnings.push(
      "Ohne USt (Privatverkauf / Kleinunternehmer nach § 19 UStG): Kosten werden brutto angesetzt, es gibt keinen Vorsteuerabzug.",
    );
  }
  if (input.holdingDays > 90) {
    warnings.push("Standzeit über 90 Tage: Kapitalbindung und Wertverlust prüfen.");
  }
  return warnings;
}

export function calculateDeal(input           )             {
  const core = computeCore(input, input.purchasePrice, input.expectedSalePrice);
  const roiPct = core.totalCost > 0 ? (core.profit / core.totalCost) * 100 : 0;
  const annualizedRoiPct =
    input.holdingDays > 0 ? (roiPct * 365) / input.holdingDays : null;
  const { verdict, reasons } = judge(input, core.profit, roiPct);

  return {
    taxMode: input.taxMode,
    revenueGross: roundCents(input.expectedSalePrice),
    outputVat: roundCents(core.outputVat),
    revenueNet: roundCents(core.revenueNet),
    marginGross: core.marginGross === null ? null : roundCents(core.marginGross),
    purchaseCost: roundCents(core.purchaseCost),
    inputVatPurchase: roundCents(core.inputVatPurchase),
    costsGross: roundCents(core.costsGross),
    costsEffective: roundCents(core.costsEffective),
    inputVatCosts: roundCents(core.inputVatCosts),
    standingCost: roundCents(core.standingCost),
    financingCost: roundCents(core.financingCost),
    holdingCost: roundCents(core.holdingCost),
    totalCost: roundCents(core.totalCost),
    profit: roundCents(core.profit),
    roiPct: roundCents(roiPct),
    annualizedRoiPct: annualizedRoiPct === null ? null : roundCents(annualizedRoiPct),
    breakEvenSalePrice: roundCents(solveBreakEvenSalePrice(input)),
    maxPurchasePrice: roundCents(solveMaxPurchasePrice(input)),
    verdict,
    verdictReasons: reasons,
    warnings: collectWarnings(input),
  };
}

                                
                            
                       
                                                                                      
                                 
 

/** Vergleicht § 25a und Regelbesteuerung für denselben Deal. */
export function compareTaxModes(input           )                {
  const standard = calculateDeal({ ...input, taxMode: "standard" });
  const marginAllowed = input.purchaseSource !== "vat_business";
  const margin = marginAllowed ? calculateDeal({ ...input, taxMode: "margin" }) : null;
  return {
    margin,
    standard,
    marginAdvantage: margin ? roundCents(margin.profit - standard.profit) : null,
  };
}
