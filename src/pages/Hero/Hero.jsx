import { useCallback } from "react";
import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import TypingAnimation from "../../animation/TypingAnimation";
import ReceiptCard from "./ReceiptCard";

const ROLES = ["Front-end Developer.", "React Native Builder.", "POS & Ledger Systems."];

const Hero = () => {
  const handleViewWork = useCallback((event) => {
    event.preventDefault();
    document.getElementById("project")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section id="home" className="scroll-mt-16 pb-20 pt-28 tablet:pb-28 tablet:pt-36">
      <Container>
        <div className="grid gap-12 tablet:grid-cols-12 tablet:items-center tablet:gap-8">
          {/* Copy — fades/lifts in once on load; the Hero sits above the
              fold so it can't wait for a scroll trigger like the rest
              of the page (see components/ui/Reveal.jsx). */}
          <div className="tablet:col-span-7 animate-fade-up">
            <span className="inline-flex items-center gap-2 border border-line px-3 py-1 font-mono text-label uppercase tracking-[0.14em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-stamp" aria-hidden="true" />
              Profile — Cirebon, Indonesia
            </span>

            <h1 className="mt-6 font-mono text-display text-ink">
              Dhodi Surya
              <br />
              Sayogo.
            </h1>

            <p className="mt-4 min-h-[1.6em] font-mono text-h3 text-ink-muted">
              <TypingAnimation strings={ROLES} />
            </p>

            <p className="mt-6 max-w-md text-body text-ink-muted">
              I build point-of-sale, invoicing, and admin tools for small Indonesian
              businesses — the backend logic and the screen someone taps a hundred
              times a day.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                as="a"
                href="https://drive.google.com/file/d/1RIe-VRwnUy0P356QEC9bxqP6mfSYBiwD/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </Button>
              <Button as="a" href="#project" variant="ghost" onClick={handleViewWork}>
                View Work
              </Button>
            </div>
          </div>

          {/* Signature: printed intro slip — lags the copy by a beat so
              the two don't land as one flat flash. */}
          <div className="tablet:col-span-5 animate-fade-up" style={{ animationDelay: "150ms" }}>
            <ReceiptCard />
          </div>
        </div>
      </Container>

      {/* Perforated seam into the next section — used sparingly, at the seam only. */}
      <div className="edge-perforated mt-20 h-2 tablet:mt-28" aria-hidden="true" />
    </section>
  );
};

export default Hero;
