'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "hk-mortgage-stress",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "HK",
    "jurisdiction": "Hong Kong SAR — Hong Kong Monetary Authority (HKMA)",
    "taxYear": 2026,
    "effectiveFrom": "2024-10-16",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Hong Kong Monetary Authority (HKMA)",
    "officialUrl": "https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/10/20241016-3/",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Hong_Kong",
    "sources": [
      "S1: Hong Kong Monetary Authority (HKMA) — Countercyclical Macroprudential Measures for Property Mortgage Loans (70% LTV & 50% DSR Standardization, eff. 2024-10-16): https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/10/20241016-3/",
      "S2: Hong Kong Monetary Authority (HKMA) — Suspension of Interest Rate Stress Testing Requirement (eff. 2024-02-28): https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/02/20240228-3/"
    ],
    "exclusions": [
      "Excludes HKMC Mortgage Insurance Programme (MIP) single premium schedules, stamp duty (AVD), legal fees, and bank cash rebates.",
      "Does not replace lender underwriting, credit bureau checks, or official legal/financial advice."
    ],
    "assumptions": [
      "All HKD amounts are computed in exact integer cents (1 HKD = 100 cents) with HALF_UP rounding to 2 decimal places; loan principal rounds to whole HKD (round0) per HKMA baseline specification.",
      "Mandatory +200 bps interest rate stress test is suspended by HKMA since 2024-02-28; the +200 bps figure shown is strictly an informational sensitivity reference."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "hk-hkma-mortgage-2026",
      "from": "2024-10-16",
      "toExclusive": "2027-01-01",
      "paramsRef": "hkma2026"
    }
  ],
  "format": {
    "currency": "HKD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "propertyPriceHkd",
      "type": "money",
      "min": "1",
      "max": "100000000000",
      "default": "8000000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "ltvPct",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "10000",
      "default": "70.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "annualRatePct",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "5000",
      "default": "3.50",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "tenureYears",
      "type": "integer",
      "min": "1",
      "max": "30",
      "default": "30",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthlyIncomeHkd",
      "type": "money",
      "min": "1",
      "max": "10000000000",
      "default": "60000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "otherDebtHkd",
      "type": "money",
      "min": "0",
      "max": "10000000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "hkma2026": {
      "zero": "0",
      "one": "1",
      "twelve": "12",
      "fifty": "50",
      "hundred": "100",
      "twoHundred": "200",
      "maxLtvBps": "7000",
      "maxDsrBps": "5000",
      "tenThousand": "10000",
      "oneMillion": "1000000",
      "minPositive": "1",
      "maxPriceCents": "100000000000",
      "maxIncomeCents": "10000000000",
      "maxDebtCents": "10000000000",
      "maxRateBps": "5000",
      "maxTenureYears": "30"
    }
  },
  "modules": [
    {
      "id": "amortMod",
      "module": "finance.amortization",
      "version": "1.0.0"
    }
  ],
  "nodes": [
    {
      "id": "guardPrice",
      "op": "round.clamp",
      "args": [
        "$in.propertyPriceHkd"
      ],
      "hardMin": "$p.minPositive",
      "hardMax": "$p.maxPriceCents",
      "errorField": "propertyPriceHkd"
    },
    {
      "id": "guardLtv",
      "op": "round.clamp",
      "args": [
        "$in.ltvPct"
      ],
      "hardMin": "$p.zero",
      "hardMax": "$p.tenThousand",
      "errorField": "ltvPct"
    },
    {
      "id": "guardRate",
      "op": "round.clamp",
      "args": [
        "$in.annualRatePct"
      ],
      "hardMin": "$p.zero",
      "hardMax": "$p.maxRateBps",
      "errorField": "annualRatePct"
    },
    {
      "id": "guardTenure",
      "op": "round.clamp",
      "args": [
        "$in.tenureYears"
      ],
      "hardMin": "$p.one",
      "hardMax": "$p.maxTenureYears",
      "errorField": "tenureYears"
    },
    {
      "id": "guardIncome",
      "op": "round.clamp",
      "args": [
        "$in.monthlyIncomeHkd"
      ],
      "hardMin": "$p.minPositive",
      "hardMax": "$p.maxIncomeCents",
      "errorField": "monthlyIncomeHkd"
    },
    {
      "id": "guardOtherDebt",
      "op": "round.clamp",
      "args": [
        "$in.otherDebtHkd"
      ],
      "hardMin": "$p.zero",
      "hardMax": "$p.maxDebtCents",
      "errorField": "otherDebtHkd"
    },
    {
      "id": "loanWholeHkd",
      "op": "math.mulDivRound",
      "args": [
        "$n.guardPrice",
        "$n.guardLtv",
        "$p.oneMillion"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "loanHkdCents",
      "op": "math.mul",
      "args": [
        "$n.loanWholeHkd",
        "$p.hundred"
      ]
    },
    {
      "id": "downPaymentHkdCents",
      "op": "math.sub",
      "args": [
        "$n.guardPrice",
        "$n.loanHkdCents"
      ]
    },
    {
      "id": "tenureMonths",
      "op": "math.mul",
      "args": [
        "$n.guardTenure",
        "$p.twelve"
      ]
    },
    {
      "id": "amortBase",
      "op": "module.call",
      "moduleRef": "amortMod",
      "options": {
        "rounding": "HALF_UP"
      },
      "bindings": {
        "principalMinor": "$n.loanHkdCents",
        "termMonths": "$n.tenureMonths",
        "initialRateBps": "$n.guardRate"
      }
    },
    {
      "id": "totalMonthlyDebtCents",
      "op": "math.add",
      "args": [
        "$n.amortBase.initialPaymentMinor",
        "$n.guardOtherDebt"
      ]
    },
    {
      "id": "dsrBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalMonthlyDebtCents",
        "$p.tenThousand",
        "$n.guardIncome"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "passLtv",
      "op": "logic.lte",
      "args": [
        "$n.guardLtv",
        "$p.maxLtvBps"
      ]
    },
    {
      "id": "passDsr",
      "op": "logic.lte",
      "args": [
        "$n.dsrBps",
        "$p.maxDsrBps"
      ]
    },
    {
      "id": "passAll",
      "op": "logic.and",
      "args": [
        "$n.passLtv",
        "$n.passDsr"
      ]
    },
    {
      "id": "needsMip",
      "op": "logic.gt",
      "args": [
        "$n.guardLtv",
        "$p.maxLtvBps"
      ]
    },
    {
      "id": "maxAllowableDebtCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.guardIncome",
        "$p.fifty",
        "$p.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "dsrHeadroomCents",
      "op": "math.sub",
      "args": [
        "$n.maxAllowableDebtCents",
        "$n.totalMonthlyDebtCents"
      ]
    },
    {
      "id": "minMonthlyIncomeCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalMonthlyDebtCents",
        "$p.hundred",
        "$p.fifty"
      ],
      "rounding": "CEIL"
    },
    {
      "id": "stressRateBps",
      "op": "math.add",
      "args": [
        "$n.guardRate",
        "$p.twoHundred"
      ]
    },
    {
      "id": "amortStress",
      "op": "module.call",
      "moduleRef": "amortMod",
      "options": {
        "rounding": "HALF_UP"
      },
      "bindings": {
        "principalMinor": "$n.loanHkdCents",
        "termMonths": "$n.tenureMonths",
        "initialRateBps": "$n.stressRateBps"
      }
    },
    {
      "id": "stressTotalDebtCents",
      "op": "math.add",
      "args": [
        "$n.amortStress.initialPaymentMinor",
        "$n.guardOtherDebt"
      ]
    },
    {
      "id": "stressDsrBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.stressTotalDebtCents",
        "$p.tenThousand",
        "$n.guardIncome"
      ],
      "rounding": "HALF_UP"
    }
  ],
  "outputs": [
    {
      "id": "loanHkdCents",
      "ref": "$n.loanHkdCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "downPaymentHkdCents",
      "ref": "$n.downPaymentHkdCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyPaymentCents",
      "ref": "$n.amortBase.initialPaymentMinor",
      "type": "money",
      "primary": true
    },
    {
      "id": "totalInterestCents",
      "ref": "$n.amortBase.totalInterestMinor",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalRepaymentCents",
      "ref": "$n.amortBase.totalPaidMinor",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalMonthlyDebtCents",
      "ref": "$n.totalMonthlyDebtCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "dsrBps",
      "ref": "$n.dsrBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "passLtv",
      "ref": "$n.passLtv",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "passDsr",
      "ref": "$n.passDsr",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "passAll",
      "ref": "$n.passAll",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "needsMip",
      "ref": "$n.needsMip",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "maxAllowableDebtCents",
      "ref": "$n.maxAllowableDebtCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "dsrHeadroomCents",
      "ref": "$n.dsrHeadroomCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "minMonthlyIncomeCents",
      "ref": "$n.minMonthlyIncomeCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "stressMonthlyPaymentCents",
      "ref": "$n.amortStress.initialPaymentMinor",
      "type": "money",
      "primary": false
    },
    {
      "id": "stressDsrBps",
      "ref": "$n.stressDsrBps",
      "type": "integer",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
