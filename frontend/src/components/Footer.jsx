import { BrainCircuit, ExternalLink } from "lucide-react";
import { API_BASE_URL } from "../services/api";

const TECH_STACK = [
  "React.js",
  "Vite",
  "Axios",
  "FastAPI",
  "Scikit-learn",
  "Joblib",
  "Render",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="logo-badge">
              <BrainCircuit size={20} />
            </span>
            <span>ML Prediction</span>
          </a>
          <p className="footer-description">
            An interactive Machine Learning Student Marks Prediction Dashboard
            powered by a Scikit-learn Linear Regression model deployed on
            FastAPI and Render.
          </p>
          <a
            href={`${API_BASE_URL}/docs`}
            target="_blank"
            rel="noreferrer"
            className="footer-api-link"
          >
            <span>Inspect Live FastAPI Docs</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#prediction">Prediction</a>
            </li>
            <li>
              <a href="#how-it-works">How It Works</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Technology Stack</h4>
          <div className="tech-badges">
            {TECH_STACK.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
          <p className="footer-endpoint-info">
            Backend Endpoint: <code>{API_BASE_URL}</code>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {year} ML Prediction. All rights reserved.</p>
          <p>Student Marks Prediction System • React + FastAPI</p>
        </div>
      </div>
    </footer>
  );
}
