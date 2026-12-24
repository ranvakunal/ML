import { useEffect, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  WifiOff,
} from "lucide-react";
import {
  API_BASE_URL,
  checkBackendStatus,
  predictMarks,
} from "../services/api";
import Result from "./Result";

const QUICK_HOURS = [2, 4.5, 5, 7.5, 9];

export default function Prediction() {
  const [studyHours, setStudyHours] = useState("");
  const [validationError, setValidationError] = useState("");
  const [apiError, setApiError] = useState("");
  const [isPredicting, setIsPredicting] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const [backendStatus, setBackendStatus] = useState({
    state: "checking", // "checking" | "online" | "offline"
    message: "Checking FastAPI backend connection...",
  });

  const verifyBackend = async () => {
    setBackendStatus({
      state: "checking",
      message: "Checking FastAPI backend connection...",
    });

    try {
      const res = await checkBackendStatus();
      setBackendStatus({
        state: "online",
        message: res.message || "Server is running",
      });
    } catch (err) {
      setBackendStatus({
        state: "offline",
        message: err.message,
      });
    }
  };

  useEffect(() => {
    verifyBackend();
  }, []);

  const validateStudyHours = (rawValue) => {
    const trimmed = String(rawValue).trim();

    if (!trimmed) {
      return "Please enter your study hours.";
    }

    const numeric = Number(trimmed);
    if (Number.isNaN(numeric) || !Number.isFinite(numeric)) {
      return "Please enter a valid numerical value for study hours.";
    }

    if (numeric <= 0) {
      return "Please enter positive study hours greater than 0.";
    }

    return "";
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setStudyHours(value);
    if (validationError) {
      setValidationError("");
    }
    if (apiError) {
      setApiError("");
    }
  };

  const handleQuickFill = (hours) => {
    setStudyHours(String(hours));
    setValidationError("");
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errorMsg = validateStudyHours(studyHours);
    if (errorMsg) {
      setValidationError(errorMsg);
      setApiError("");
      return;
    }

    setValidationError("");
    setApiError("");
    setIsPredicting(true);

    try {
      const result = await predictMarks(studyHours.trim());
      setPrediction(result);
      setBackendStatus({
        state: "online",
        message: "Server is running",
      });
    } catch (err) {
      setPrediction(null);
      setApiError(err.message);
    } finally {
      setIsPredicting(false);
    }
  };

  const handleClear = () => {
    setStudyHours("");
    setValidationError("");
    setApiError("");
    setPrediction(null);
  };

  return (
    <section id="prediction" className="section prediction-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive ML Dashboard</span>
          <h2 className="section-title">Student Marks Prediction</h2>
          <p className="section-subtitle">
            Enter your daily study hours below to get a live prediction from the
            deployed FastAPI Linear Regression model.
          </p>
        </div>

        <div className="status-banner-wrapper">
          <div className={`status-pill status-${backendStatus.state}`}>
            {backendStatus.state === "checking" && (
              <Loader2 size={15} className="spin" />
            )}
            {backendStatus.state === "online" && <CheckCircle2 size={15} />}
            {backendStatus.state === "offline" && <WifiOff size={15} />}
            <span>
              {backendStatus.state === "online"
                ? `Backend Connected (${backendStatus.message})`
                : backendStatus.state === "checking"
                ? backendStatus.message
                : `Backend Check: ${backendStatus.message}`}
            </span>
            <button
              type="button"
              className="status-refresh-btn"
              onClick={verifyBackend}
              disabled={backendStatus.state === "checking"}
              title={`Check ${API_BASE_URL}/`}
            >
              <RefreshCw
                size={14}
                className={backendStatus.state === "checking" ? "spin" : ""}
              />
              <span>Recheck</span>
            </button>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="card prediction-card">
            <div className="card-header-row">
              <div className="card-icon-box">
                <BookOpen size={22} />
              </div>
              <div>
                <h3 className="card-title">Student Marks Prediction</h3>
                <p className="card-caption">
                  Connected endpoint: <code>POST /insert</code>
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="prediction-form">
              <div className="form-group">
                <label htmlFor="study-hours-input" className="form-label">
                  Enter Study Hours
                </label>
                <div className="input-wrapper">
                  <input
                    id="study-hours-input"
                    name="StudyHours"
                    type="number"
                    step="any"
                    min="0"
                    inputMode="decimal"
                    placeholder="e.g., 5 or 7.5"
                    value={studyHours}
                    onChange={handleInputChange}
                    disabled={isPredicting}
                    className={`form-input ${
                      validationError ? "form-input-error" : ""
                    }`}
                    aria-invalid={Boolean(validationError)}
                    aria-describedby={
                      validationError ? "study-hours-error" : undefined
                    }
                  />
                  <span className="input-unit">hrs</span>
                </div>

                {validationError && (
                  <p id="study-hours-error" className="field-error" role="alert">
                    <AlertCircle size={15} />
                    <span>{validationError}</span>
                  </p>
                )}
              </div>

              <div className="quick-fill-row">
                <span className="quick-fill-label">Quick test values:</span>
                <div className="quick-fill-chips">
                  {QUICK_HOURS.map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      className={`chip-btn ${
                        studyHours === String(hrs) ? "chip-btn-active" : ""
                      }`}
                      onClick={() => handleQuickFill(hrs)}
                      disabled={isPredicting}
                    >
                      {hrs} hrs
                    </button>
                  ))}
                </div>
              </div>

              {apiError && (
                <div className="alert-error" role="alert">
                  <AlertCircle size={18} className="alert-icon" />
                  <div>
                    <strong>Prediction Request Failed</strong>
                    <p>{apiError}</p>
                  </div>
                </div>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary btn-predict"
                  disabled={isPredicting}
                >
                  {isPredicting ? (
                    <>
                      <Loader2 size={18} className="spin" />
                      <span>Predicting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Predict Marks</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleClear}
                  disabled={isPredicting && !studyHours}
                >
                  <RotateCcw size={17} />
                  <span>Clear</span>
                </button>
              </div>

              {isPredicting && (
                <div className="loading-note" aria-live="polite">
                  <span className="pulse-dot" />
                  <span>
                    Sending request to Render ML server. Free-tier instances may
                    take a few seconds on cold start...
                  </span>
                </div>
              )}
            </form>
          </div>

          <Result prediction={prediction} isPredicting={isPredicting} />
        </div>
      </div>
    </section>
  );
}
