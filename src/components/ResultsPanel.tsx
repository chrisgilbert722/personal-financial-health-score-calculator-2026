import { FinancialHealthResult } from '../logic/financialHealthCalculations';
interface ResultsPanelProps { result: FinancialHealthResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Financial Health Score</h2>
            <div className="hero-number">{result.scoreLow} – {result.scoreHigh} / 100</div>
            <div className="hero-label">Informational financial health score range</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{result.categoryLow} – {result.categoryHigh}</div><div className="stat-label">Rating</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.strongestArea}</div><div className="stat-label">Strongest Area</div></div>
                <div className="secondary-stat"><div className="stat-value">5</div><div className="stat-label">Categories</div></div>
            </div>
        </div>
    );
}
