import { ArrowRight, Sparkles, TrendingUp, Cpu, GraduationCap } from "lucide-react";
import heroVisual from "../assets/hero-ml-visual.svg";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-glow hero-bg-glow-1" aria-hidden="true" />
      <div className="hero-bg-glow hero-bg-glow-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content fade-in-up">
          <div className="hero-badge">
            <Sparkles size={15} />
            <span>Linear Regression • FastAPI + Render ML Backend</span>
          </div>

          <h1 className="hero-title">
            Predict Your Academic Performance with{" "}
            <span className="gradient-text">Machine Learning</span>
          </h1>

          <p className="hero-subtitle">
            Discover how your study hours influence your academic performance
            using our Machine Learning prediction system.
          </p>

          <div className="hero-buttons">
            <a href="#prediction" className="btn btn-primary btn-lg">
              <span>Get Started</span>
              <ArrowRight size={18} />
            </a>
            <a href="#how-it-works" className="btn btn-secondary btn-lg">
              <span>Explore Prediction</span>
            </a>
          </div>

          <div className="hero-highlights">
            <div className="highlight-pill">
              <Cpu size={16} />
              <span>Scikit-learn Model</span>
            </div>
            <div className="highlight-pill">
              <TrendingUp size={16} />
              <span>Real-Time API Inference</span>
            </div>
            <div className="highlight-pill">
              <GraduationCap size={16} />
              <span>Instant Marks Estimate</span>
            </div>
          </div>
        </div>

        <div className="hero-visual fade-in-up delay-1">
          <div className="hero-card">
            <div className="hero-card-header">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-card-tag">Linear Regression Pipeline</span>
            </div>

            <img
              src={heroVisual}
              alt="Linear regression trend visualization mapping study hours to predicted marks"
              className="hero-svg-preview"
            />

            <div className="hero-pipeline-steps">
              <div className="pipeline-node">
                <span className="pipeline-label">Input Feature</span>
                <strong>StudyHours (float)</strong>
              </div>
              <ArrowRight size={18} className="pipeline-arrow" />
              <div className="pipeline-node">
                <span className="pipeline-label">ML Endpoint</span>
                <strong>POST /insert</strong>
              </div>
              <ArrowRight size={18} className="pipeline-arrow" />
              <div className="pipeline-node">
                <span className="pipeline-label">Model Output</span>
                <strong>Predicted Marks</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
