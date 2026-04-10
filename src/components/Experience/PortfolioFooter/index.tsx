const PortfolioFooter = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-12">

      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">
            terminal
          </span>
          <span className="font-bold">
            MERN Dev Portfolio
          </span>
        </div>

        <div className="flex gap-8 text-sm text-slate-500">

          <a href="#" className="hover:text-primary">
            GitHub
          </a>

          <a href="#" className="hover:text-primary">
            LinkedIn
          </a>

          <a href="#" className="hover:text-primary">
            Twitter
          </a>

        </div>

        <p className="text-sm text-slate-500">
          © 2024 Portfolio
        </p>

      </div>

    </footer>
  );
};

export default PortfolioFooter;