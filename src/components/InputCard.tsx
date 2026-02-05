import { FinancialHealthInput } from '../logic/financialHealthCalculations';

interface InputCardProps { inputs: FinancialHealthInput; setInputs: React.Dispatch<React.SetStateAction<FinancialHealthInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Emergency Fund</label>
                    <select value={inputs.emergencyFund} onChange={e => setInputs(prev => ({ ...prev, emergencyFund: e.target.value }))}>
                        <option value="none">No Emergency Fund</option>
                        <option value="1-month">1 Month of Expenses</option>
                        <option value="3-months">3 Months of Expenses</option>
                        <option value="6-months">6 Months of Expenses</option>
                        <option value="12-months">12+ Months of Expenses</option>
                    </select>
                </div>
                <div className="input-group"><label>Debt-to-Income Ratio</label>
                    <select value={inputs.debtToIncome} onChange={e => setInputs(prev => ({ ...prev, debtToIncome: e.target.value }))}>
                        <option value="very-high">Very High (50%+)</option>
                        <option value="high">High (36%–50%)</option>
                        <option value="moderate">Moderate (20%–35%)</option>
                        <option value="low">Low (under 20%)</option>
                        <option value="none">No Debt</option>
                    </select>
                </div>
                <div className="input-group"><label>Savings Rate</label>
                    <select value={inputs.savingsRate} onChange={e => setInputs(prev => ({ ...prev, savingsRate: e.target.value }))}>
                        <option value="none">0% (Not Saving)</option>
                        <option value="low">1%–5%</option>
                        <option value="moderate">5%–15%</option>
                        <option value="good">15%–25%</option>
                        <option value="excellent">25%+</option>
                    </select>
                </div>
                <div className="input-group"><label>Credit Utilization</label>
                    <select value={inputs.creditUtilization} onChange={e => setInputs(prev => ({ ...prev, creditUtilization: e.target.value }))}>
                        <option value="maxed">Maxed Out (90%+)</option>
                        <option value="high">High (50%–90%)</option>
                        <option value="moderate">Moderate (30%–50%)</option>
                        <option value="low">Low (10%–30%)</option>
                        <option value="minimal">Minimal (under 10%)</option>
                    </select>
                </div>
                <div className="input-group"><label>Investment Allocation</label>
                    <select value={inputs.investmentAllocation} onChange={e => setInputs(prev => ({ ...prev, investmentAllocation: e.target.value }))}>
                        <option value="none">No Investments</option>
                        <option value="minimal">Minimal (employer match only)</option>
                        <option value="moderate">Moderate (10%–15% of income)</option>
                        <option value="good">Good (15%–25% of income)</option>
                        <option value="excellent">Excellent (25%+ of income)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
