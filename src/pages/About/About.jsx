import profilImage from "../../assets/img/profil.png";
import Container from "../../components/ui/Container";
import SectionLabel from "../../components/ui/SectionLabel";
import Reveal from "../../components/ui/Reveal";
import { ABOUT_LEAD, ABOUT_TEXT } from "../../constants";

/**
 * Short narrative, not a full biodata page. The photo is desaturated
 * to grayscale so the stamp-red accent stays the only saturated color
 * on the page, and it carries a plain photo caption — the one small
 * nod to the "printed document" register, not a repeat of the Hero's
 * receipt motif.
 */
const About = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-16 pb-20 pt-4 tablet:pb-28 tablet:pt-12">
      <Container>
        <SectionLabel field="SECTION" title="About" note="Cirebon, ID" headingId="about-heading" />

        <div className="mt-2 grid gap-10 tablet:grid-cols-12 tablet:gap-12">
          <Reveal className="tablet:col-span-4">
            <div className="mx-auto max-w-[240px] border border-line bg-paper-raised p-3 tablet:max-w-none">
              <img
                src={profilImage}
                alt="Dhodi Surya Sayogo"
                className="w-full grayscale"
              />
            </div>
            <span className="mt-3 block text-center font-mono text-caption text-ink-faint tablet:text-left">
              Fig. 01 — Cirebon
            </span>
          </Reveal>

          <Reveal delay={100} className="tablet:col-span-8">
            <p className="font-mono text-h3 leading-snug text-ink">{ABOUT_LEAD}</p>
            <p className="mt-5 max-w-2xl text-body text-ink-muted">{ABOUT_TEXT}</p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-caption uppercase tracking-[0.08em] text-ink-faint">
              <li>React &amp; React Native</li>
              <li>Vue.js</li>
              <li>Tailwind CSS</li>
              <li>Offline-first</li>
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default About;
