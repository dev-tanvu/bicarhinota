import { HeroCarousel } from "@/components/hero-carousel";
import { Navbar } from "@/components/navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground pb-24">
        {/* Full-width, 100vh Hero Carousel */}
        <HeroCarousel />

        {/* Centered, Padded Page Content */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 space-y-12">
          <section className="mx-auto max-w-6xl rounded-3xl border border-border/70 bg-card p-8 shadow-sm shadow-slate-200/10 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ff2d2d]">Welcome</p>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Bicharhinota is built for fast action.</h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
              This responsive site uses a bold red, black, and white palette and includes a hero carousel that links directly to frooxi.com.
            </p>
          </section>

          <section id="location" className="mx-auto max-w-6xl rounded-3xl border border-border/70 bg-card p-8 shadow-sm shadow-slate-200/10 sm:p-10">
            <h2 className="text-3xl font-semibold">Location</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Track important locations, show maps, or connect real-world places to your reports in a mobile-friendly layout.
            </p>
          </section>

          <section id="reports" className="mx-auto max-w-6xl rounded-3xl border border-border/70 bg-muted p-8 shadow-sm shadow-slate-200/10 sm:p-10">
            <h2 className="text-3xl font-semibold">Reports</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              View current cases and summaries, or use the report button to add new incident details quickly.
            </p>
          </section>

          <section id="analytics" className="mx-auto max-w-6xl rounded-3xl border border-border/70 bg-card p-8 shadow-sm shadow-slate-200/10 sm:p-10">
            <h2 className="text-3xl font-semibold">Analytics</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Analyse trends, charts, and key metrics for the latest cases. The navigation adapts across all screen sizes.
            </p>
          </section>

          <section id="report" className="mx-auto max-w-6xl rounded-3xl border border-border/70 bg-muted p-8 shadow-sm shadow-slate-200/10 sm:p-10">
            <h2 className="text-3xl font-semibold">Report a Case</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              This button is always visible on mobile and remains available in the desktop header as well.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
