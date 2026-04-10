const Stats = () => {
  return (
    <section className="max-w-7xl mx-auto w-full px-6 pb-20 grid grid-cols-2 md:grid-cols-4 gap-8">

      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-primary">
        <p className="text-3xl font-black">5+</p>
        <p className="text-sm text-slate-500">Years Experience</p>
      </div>

      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-primary">
        <p className="text-3xl font-black">50+</p>
        <p className="text-sm text-slate-500">Projects Done</p>
      </div>

      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-primary">
        <p className="text-3xl font-black">20+</p>
        <p className="text-sm text-slate-500">Global Clients</p>
      </div>

      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-primary">
        <p className="text-3xl font-black">100%</p>
        <p className="text-sm text-slate-500">Satisfaction</p>
      </div>

    </section>
  );
};

export default Stats;