import { TrustIndicator } from "./PropertiesSharedComponents";

function PropertiesHeader() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50/30 via-background to-indigo-950/10 dark:from-indigo-950/20 dark:via-background dark:to-slate-900/20 border-b border-border py-20 text-center transition-colors duration-300">
      {/* Background radial soft blurs */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-indigo-200/30 dark:bg-indigo-950/20 opacity-20 blur-3xl"></div>

      <div className="relative mx-auto max-w-4xl px-6 space-y-6">
        
        {/* Trust Badges */}
        <TrustIndicator />

        {/* Large Headline & Subtitle */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-black text-foreground tracking-tight leading-none">
            Find Your Perfect <span className="text-indigo-600 dark:text-indigo-400">Student Stay</span>
          </h1>

          <p className="mx-auto max-w-xl text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium">
            Discover verified PGs, hostels, and apartments near your college with transparent pricing and instant booking requests.
          </p>
        </div>

      </div>
    </section>
  );
}

export default PropertiesHeader;