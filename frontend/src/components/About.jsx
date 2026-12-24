import { Code2, Cpu, Database, Globe } from "lucide-react";

const FEATURES = [
  {
    icon: Cpu,
    title: "Linear Regression Model",
    text: "Trained using Scikit-learn to model the relationship between daily study hours and student exam marks.",
  },
  {
    icon: Database,
    title: "Joblib Model Persistence",
    text: "The trained model is serialized once and loaded by the backend so predictions run instantly without retraining.",
  },
  {
    icon: Globe,
    title: "FastAPI + Render Backend",
    text: "Served through validated REST endpoints (/ and /insert) with Pydantic schema enforcement.",
  },
  {
    icon: Code2,
    title: "Modern React + Vite UI",
    text: "Clean component-driven frontend built with React, Axios, and responsive CSS3 styling.",
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-text">
          <span className="section-eyebrow">About The Project</span>
          <h2 className="section-title">
            Machine Learning &amp; Linear Regression in Action
          </h2>
          <p className="about-paragraph">
            This project uses <strong>Machine Learning</strong> and{" "}
            <strong>Linear Regression</strong> to estimate student marks based
            on study hours. By fitting a linear relationship on student study
            data, the model predicts continuous academic scores from a single
            numerical input.
          </p>
          <p className="about-paragraph">
            The backend runs on <strong>Python</strong>,{" "}
            <strong>FastAPI</strong>, <strong>Scikit-learn</strong>, and{" "}
            <strong>Joblib</strong>, deployed on Render, while this React.js
            dashboard provides a fast, responsive interface for testing live
            predictions.
          </p>
        </div>

        <div className="about-cards-grid">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card about-feature-card">
              <div className="about-feature-icon">
                <Icon size={20} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
