import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "../components/Footer";
import { RELEASES } from "../lib/releases";

const DESC =
  "Release notes for Switchboard — what was added, improved and fixed in each version of the offline-first converter toolbox.";

export const Route = createFileRoute("/releases")({
  head: () => ({
    meta: [
      { title: "Releases — Switchboard" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Releases — Switchboard" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://switchboard.vexto.app/releases" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/releases" }],
  }),
  component: ReleasesPage,
});

function ReleasesPage() {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <h1 className="text-4xl font-bold tracking-tight mb-3">Releases</h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-12 max-w-xl">
          Everything that changed in each version of Switchboard, newest first.
        </p>

        <div className="relative border-l border-border pl-6 sm:pl-8 space-y-14">
          {RELEASES.map((r) => (
            <section key={r.version} className="relative">
              <span
                className="absolute -left-[31px] sm:-left-[39px] top-1.5 size-3 rounded-full bg-brand ring-4 ring-background"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                <h2 className="text-xl font-bold tracking-tight">v{r.version}</h2>
                <span className="text-xs text-muted-foreground">{r.date}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{r.summary}</p>

              <div className="space-y-6">
                {r.changes.map((g) => (
                  <div key={g.type}>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand mb-2">
                      {g.type}
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                      {g.items.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 size-1 rounded-full bg-border shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground space-y-3">
          <p>
            New to Switchboard? Start with the{" "}
            <Link to="/" className="text-foreground hover:underline">
              tool list
            </Link>{" "}
            or read{" "}
            <Link to="/about" className="text-foreground hover:underline">
              About
            </Link>
            .
          </p>
          <p>
            Spotted a bug or want a converter added?{" "}
            <Link to="/contact" className="text-foreground hover:underline">
              Get in touch
            </Link>
            .
          </p>
        </section>
      </div>
      <Footer />
    </div>
  );
}
