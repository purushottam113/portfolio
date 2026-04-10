import Container from "../ui/Container";

const Footer = () => {
  return (
    <footer className="border-t border-white/[0.05] py-10">
      <Container className="flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Purushottam Tulse</p>
        <p>Built with React, Tailwind CSS, and Framer Motion.</p>
      </Container>
    </footer>
  );
};

export default Footer;
