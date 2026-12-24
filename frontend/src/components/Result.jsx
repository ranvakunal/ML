import {
  Award,
  BarChart3,
  Clock,
  Loader2,
  Sparkles,
  TrendingUp,
} from "lucide-react";

function getPerformanceIndicator(marks) {
  if (marks >= 85) {
    return {
      label: "Excellent Performance",
      tone: "excellent",
      description: "Outstanding projected academic outcome.",
    };
  }
  if (marks >= 70) {
    return {
      label: "Very Good Performance",
      tone: "very-good",
      description: "Strong projected score with consistent study effort.",
    };
  }
  if (marks >= 55) {
    return {
      label: "Good Performance",
      tone: "good",
      description: "Solid baseline with room to push higher.",
    };
  }
  if (marks >= 40) {
    return {
      label: "Average Performance",
      tone: "average",
      description: "Passing range; additional study hours could boost marks.",
    };
  }
  return {
    label: "Needs Improvement",
    tone: "needs-work",
    description: "Increasing dedicated study time may significantly improve marks.",
  };
}

export default function Result({ prediction, isPredicting }) {
  if (isPredicting) {
    return (
      <div className="card result-card result-loading">
        <div className="result-placeholder">
          <div className="loading-ring">
            <Loader2 size={32} className="spin" />
          </div>
          <h3>Running ML Inference...</h3>
          <p>
            Waiting for your Linear Regression model on Render to return the
            predicted marks.
          </p>
        </div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="card result-card result-empty">
        <div className="result-placeholder">
          <div className="empty-icon-box">
            <BarChart3 size={30} />
          </div>
          <h3>Prediction Result</h3>
          <p>
            Enter your study hours and click <strong>Predict Marks</strong> to
            view the live prediction returned by the backend ML model.
          </p>
          <div className="empty-schema-hint">
            <span>Expected key:</span>
            <code>&quot;Your marks is&quot;</code>
          </div>
        </div>
      </div>
    );
  }

  const { predictedMarks, studyHours } = prediction;
  const formattedMarks = predictedMarks.toFixed(2);
  const progressPercent = Math.max(0, Math.min(100, predictedMarks));
  const indicator = getPerformanceIndicator(predictedMarks);

  return (
    <div
      className="card result-card result-populated fade-in-up"
      aria-live="polite"
    >
      <div className="result-top-bar">
        <span className="result-badge-live">
          <Sparkles size={14} />
          <span>Live Model Prediction</span>
        </span>
        <span className={`indicator-badge indicator-${indicator.tone}`}>
          <Award size={14} />
          <span>{indicator.label}</span>
        </span>
      </div>

      <div className="result-score-box">
        <span className="result-score-label">Predicted Marks</span>
        <div className="result-score-value">{formattedMarks}</div>
        <span className="result-raw-note">
          Raw backend response (&quot;Your marks is&quot;):{" "}
          <code>{predictedMarks}</code>
        </span>
      </div>

      <div className="result-progress-section">
        <div className="progress-labels">
          <span>Score Scale (0 – 100)</span>
          <span>{progressPercent.toFixed(1)}%</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="result-metrics-grid">
        <div className="result-metric-tile">
          <div className="metric-icon">
            <Clock size={18} />
          </div>
          <div>
            <span className="metric-label">Study Hours Entered</span>
            <strong className="metric-value">{studyHours} hrs</strong>
          </div>
        </div>

        <div className="result-metric-tile">
          <div className="metric-icon">
            <TrendingUp size={18} />
          </div>
          <div>
            <span className="metric-label">Performance Indicator</span>
            <strong className="metric-value">{indicator.label}</strong>
          </div>
        </div>
      </div>

      <p className="result-description">{indicator.description}</p>
    </div>
  );
}
