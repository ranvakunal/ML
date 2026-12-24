import {
  Activity,
  Brain,
  ClipboardEdit,
  MonitorCheck,
  Send,
  Server,
} from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Enter Your Study Hours",
    description: "Enter your study hours into the interactive dashboard input.",
    icon: ClipboardEdit,
  },
  {
    step: "02",
    title: "Submit Your Information",
    description: "Click Predict Marks after client-side validation passes.",
    icon: Send,
  },
  {
    step: "03",
    title: "React Calls FastAPI",
    description:
      "React sends your StudyHours JSON payload to the FastAPI backend via Axios.",
    icon: Server,
  },
  {
    step: "04",
    title: "Backend Loads ML Model",
    description:
      "The deployed backend uses the pre-trained Scikit-learn model saved with Joblib.",
    icon: Brain,
  },
  {
    step: "05",
    title: "Model Predicts Marks",
    description:
      "The Linear Regression model computes the predicted marks for your study hours.",
    icon: Activity,
  },
  {
    step: "06",
    title: "Frontend Displays Result",
    description:
      "The React dashboard renders the exact predicted marks and performance indicator.",
    icon: MonitorCheck,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section how-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">End-to-End Architecture</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            From your browser input to real-time machine learning inference on
            Render in six straightforward steps.
          </p>
        </div>

        <div className="steps-grid">
          {STEPS.map(({ step, title, description, icon: Icon }) => (
            <article key={step} className="card step-card">
              <div className="step-card-top">
                <div className="step-icon">
                  <Icon size={22} />
                </div>
                <span className="step-number">Step {step}</span>
              </div>
              <h3 className="step-title">{title}</h3>
              <p className="step-description">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
