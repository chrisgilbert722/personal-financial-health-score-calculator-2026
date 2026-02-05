export interface FinancialHealthInput {
  emergencyFund: string;
  debtToIncome: string;
  savingsRate: string;
  creditUtilization: string;
  investmentAllocation: string;
}

export interface FinancialHealthResult {
  scoreLow: number;
  scoreHigh: number;
  categoryLow: string;
  categoryHigh: string;
  strongestArea: string;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const EMERGENCY_SCORE: Record<string, [number, number]> = {
  'none': [0, 5],
  '1-month': [10, 15],
  '3-months': [15, 20],
  '6-months': [20, 25],
  '12-months': [25, 30],
};

const DTI_SCORE: Record<string, [number, number]> = {
  'very-high': [0, 5],
  'high': [5, 10],
  'moderate': [10, 15],
  'low': [15, 20],
  'none': [20, 25],
};

const SAVINGS_SCORE: Record<string, [number, number]> = {
  'none': [0, 3],
  'low': [5, 8],
  'moderate': [8, 13],
  'good': [13, 18],
  'excellent': [18, 20],
};

const CREDIT_SCORE: Record<string, [number, number]> = {
  'maxed': [0, 2],
  'high': [3, 6],
  'moderate': [6, 9],
  'low': [9, 12],
  'minimal': [12, 15],
};

const INVEST_SCORE: Record<string, [number, number]> = {
  'none': [0, 2],
  'minimal': [3, 5],
  'moderate': [5, 7],
  'good': [7, 9],
  'excellent': [9, 10],
};

function getCategory(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  if (score >= 20) return 'Needs Improvement';
  return 'Critical';
}

function getStrongest(scores: { label: string; low: number; high: number }[]): string {
  let best = scores[0]!;
  for (const s of scores) {
    if ((s.low + s.high) / 2 > (best.low + best.high) / 2) {
      best = s;
    }
  }
  return best.label;
}

export function calculateFinancialHealth(input: FinancialHealthInput): FinancialHealthResult {
  const emergency = EMERGENCY_SCORE[input.emergencyFund] ?? EMERGENCY_SCORE['none']!;
  const dti = DTI_SCORE[input.debtToIncome] ?? DTI_SCORE['moderate']!;
  const savings = SAVINGS_SCORE[input.savingsRate] ?? SAVINGS_SCORE['none']!;
  const credit = CREDIT_SCORE[input.creditUtilization] ?? CREDIT_SCORE['moderate']!;
  const invest = INVEST_SCORE[input.investmentAllocation] ?? INVEST_SCORE['none']!;

  const scoreLow = emergency[0] + dti[0] + savings[0] + credit[0] + invest[0];
  const scoreHigh = emergency[1] + dti[1] + savings[1] + credit[1] + invest[1];

  const categoryLow = getCategory(scoreLow);
  const categoryHigh = getCategory(scoreHigh);

  const areas = [
    { label: 'Emergency Fund', low: emergency[0], high: emergency[1] },
    { label: 'Debt-to-Income', low: dti[0], high: dti[1] },
    { label: 'Savings Rate', low: savings[0], high: savings[1] },
    { label: 'Credit Utilization', low: credit[0], high: credit[1] },
    { label: 'Investment Allocation', low: invest[0], high: invest[1] },
  ];

  const strongestArea = getStrongest(areas);

  const breakdown: FinancialHealthResult['breakdown'] = [
    { label: 'Emergency Fund', valueLow: String(emergency[0]) + '/30', valueHigh: String(emergency[1]) + '/30' },
    { label: 'Debt-to-Income Ratio', valueLow: String(dti[0]) + '/25', valueHigh: String(dti[1]) + '/25' },
    { label: 'Savings Rate', valueLow: String(savings[0]) + '/20', valueHigh: String(savings[1]) + '/20' },
    { label: 'Credit Utilization', valueLow: String(credit[0]) + '/15', valueHigh: String(credit[1]) + '/15' },
    { label: 'Investment Allocation', valueLow: String(invest[0]) + '/10', valueHigh: String(invest[1]) + '/10' },
    { label: 'Total Score', valueLow: String(scoreLow) + '/100', valueHigh: String(scoreHigh) + '/100' },
  ];

  return { scoreLow, scoreHigh, categoryLow, categoryHigh, strongestArea, breakdown };
}
