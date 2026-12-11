import "./index.css";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { GazeCharacter } from "./components/ui/gaze-character.tsx";
import { ConditionsSpotlightSection } from "./components/ui/conditions-spotlight.tsx";
import { OpdStepStackSection } from "./components/ui/opd-step-stack.tsx";
import { ReviewsMarquee } from "./components/ui/reviews-marquee.tsx";
import { TulasiFooter } from "./components/ui/tulasi-footer.tsx";

const mountNode =
  document.getElementById("crowd-hero-root") ?? document.getElementById("root");

if (mountNode) {
  createRoot(mountNode).render(<App />);
}

const conditionsNode = document.getElementById("conditions");
if (conditionsNode) {
  createRoot(conditionsNode).render(<ConditionsSpotlightSection />);
}

const opdStepsNode = document.getElementById("opd-steps-root");
if (opdStepsNode) {
  createRoot(opdStepsNode).render(<OpdStepStackSection />);
}

const reviewsNode = document.getElementById("reviews-marquee-root");
if (reviewsNode) {
  createRoot(reviewsNode).render(<ReviewsMarquee />);
}

const ctaGazeNode = document.getElementById("cta-gaze-root");
if (ctaGazeNode) {
  createRoot(ctaGazeNode).render(<GazeCharacter />);
}

const footerNode = document.getElementById("site-footer-root");
if (footerNode) {
  createRoot(footerNode).render(<TulasiFooter />);
}

