import Container from "../../components/ui/Container";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-3 font-mono text-caption text-ink-faint tablet:flex-row">
          <span>© {year} Dhodi Surya Sayogo.</span>
          <span>Built with React &amp; Tailwind CSS.</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
