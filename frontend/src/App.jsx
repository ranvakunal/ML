import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Prediction from "./components/Prediction";
import HowItWorks from "./components/HowItWorks";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <Prediction />
        <HowItWorks />
        <About />
      </main>
      <Footer />
    </div>
  );
}
