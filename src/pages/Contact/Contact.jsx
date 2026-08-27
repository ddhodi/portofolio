import { TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbBrandWhatsapp, TbMail } from "react-icons/tb";
import Container from "../../components/ui/Container";
import SectionLabel from "../../components/ui/SectionLabel";
import Reveal from "../../components/ui/Reveal";

const EMAIL = "dhodisuryasayogo@gmail.com";
const WHATSAPP_URL = "https://wa.me/628131741709";
const GITHUB_URL = "https://github.com/ddhodi";
const LINKEDIN_URL = "https://www.linkedin.com/in/dhodi-surya-sayogo-963a8a247/";
const INSTAGRAM_URL = "https://www.instagram.com/dhodisurya.s/profilecard/?igsh=ZTNhZ2VoMnBqZnhn";

/**
 * Two rows that actually do something (mailto: / wa.me links, not a
 * "Hire Me" banner with no way to act on it), plus a quiet row of
 * secondary profiles. No contact form — there's nowhere for a form
 * submission to go without a backend, and this brief is frontend-only.
 */
const Contact = () => {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-16 pb-20 pt-4 tablet:pb-28 tablet:pt-12">
      <Container>
        <SectionLabel field="SECTION" title="Contact" headingId="contact-heading" />

        <Reveal className="mt-2 max-w-2xl">
          <p className="font-mono text-h2 leading-snug text-ink">
            Have a business problem that needs a working product, not just a mockup?
          </p>
          <p className="mt-4 text-body text-ink-muted">
            I&apos;m open to freelance and full-time front-end and mobile work. Email or
            WhatsApp is the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10 flex flex-col gap-4 tablet:flex-row">
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center justify-between gap-4 border border-line bg-paper-raised px-5 py-4 transition-colors duration-150 ease-out hover:border-stamp tablet:w-80"
          >
            <span className="flex items-center gap-3 font-mono text-body text-ink">
              <TbMail
                className="h-5 w-5 text-ink-faint transition-colors duration-150 ease-out group-hover:text-stamp"
                aria-hidden="true"
              />
              Email
            </span>
            <span className="font-mono text-caption text-ink-faint" aria-hidden="true">
              ↗
            </span>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 border border-line bg-paper-raised px-5 py-4 transition-colors duration-150 ease-out hover:border-stamp tablet:w-80"
          >
            <span className="flex items-center gap-3 font-mono text-body text-ink">
              <TbBrandWhatsapp
                className="h-5 w-5 text-ink-faint transition-colors duration-150 ease-out group-hover:text-stamp"
                aria-hidden="true"
              />
              WhatsApp
            </span>
            <span className="font-mono text-caption text-ink-faint" aria-hidden="true">
              ↗
            </span>
          </a>
        </Reveal>

        <Reveal delay={200} className="mt-10 flex items-center gap-5 border-t border-line pt-8">
          <span className="font-mono text-label uppercase tracking-[0.14em] text-ink-faint">
            Elsewhere
          </span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-ink-muted transition-colors duration-150 ease-out hover:text-stamp"
          >
            <TbBrandGithub className="h-5 w-5" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-ink-muted transition-colors duration-150 ease-out hover:text-stamp"
          >
            <TbBrandLinkedin className="h-5 w-5" />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-ink-muted transition-colors duration-150 ease-out hover:text-stamp"
          >
            <TbBrandInstagram className="h-5 w-5" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
};

export default Contact;
