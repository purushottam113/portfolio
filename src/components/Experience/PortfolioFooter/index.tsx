const PortfolioFooter = () => {
  return (
    <footer className="border-t border-slate-200 py-12 dark:border-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">
            terminal
          </span>
          <span className="font-bold">Developer Portfolio</span>
        </div>

        <div className="flex gap-8 text-sm text-slate-500">
          <a className="hover:text-primary" href="#">
            GitHub
          </a>

          <a className="hover:text-primary" href="#">
            LinkedIn
          </a>

          <a className="hover:text-primary" href="#">
            Twitter
          </a>
        </div>

        <p className="text-sm text-slate-500">© 2026 Portfolio</p>
      </div>
    </footer>
  );
};

export default PortfolioFooter;
