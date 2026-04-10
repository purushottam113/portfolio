import Container from "../ui/Container";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const iconClassName =
  "flex h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/[0.03] text-slate-400 transition hover:border-[#f2b84b]/40 hover:text-[#f2b84b]";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.05] bg-[#0b0d12]/88 backdrop-blur-xl">
      <Container className="flex min-h-20 flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:py-0">
        <div className="flex items-center justify-between gap-6">
          <a
            className="text-sm font-bold uppercase tracking-[0.22em] text-white"
            href="#home"
          >
            PT.
          </a>

          <a
            className="inline-flex rounded-md bg-[#f2b84b] px-4 py-2 text-sm font-semibold text-[#17120a] transition hover:-translate-y-0.5 hover:bg-[#f6c86b] lg:hidden"
            href="mailto:purushottamtulse@gmail.com?subject=Resume%20Request"
          >
            Resume
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400 lg:gap-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="rounded-md px-2 py-1.5 transition hover:text-white"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            className={iconClassName}
            href="mailto:purushottamtulse@gmail.com"
            aria-label="Email"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <path d="M4 6h16v12H4z" />
              <path d="m4 8 8 6 8-6" />
            </svg>
          </a>

          <a className={iconClassName} href="tel:9146624275" aria-label="Phone">
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.33 1.76.62 2.6a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6.09 6.09l1.48-1.28a2 2 0 0 1 2.11-.45c.84.29 1.71.5 2.6.62A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>

          <a
            className="inline-flex rounded-md bg-[#f2b84b] px-4 py-2 text-sm font-semibold text-[#17120a] transition hover:-translate-y-0.5 hover:bg-[#f6c86b]"
            href="mailto:purushottamtulse@gmail.com?subject=Resume%20Request"
          >
            Resume
          </a>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;
