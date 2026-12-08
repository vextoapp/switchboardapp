import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "../components/Footer";
import { ShieldCheck, WifiOff, Zap } from "lucide-react";

const DESC =
  "Switchboard is an offline-first, local-only converter toolbox for the browser: 40+ tools that run on your device with no uploads and no accounts.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Switchboard" },
      { name: "description", content: DESC },
      { property: "og:title", content: "About | Switchboard" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://switchboard.vexto.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/about" }],
  }),
  component: AboutPage,
});

const categories: { name: string; items: string }[] = [
  {
    name: "Documents",
    items: "Extract PDF text, convert Markdown and HTML, build Markdown tables, create PDFs locally",
  },
  {
    name: "Images & media",
    items: "Convert and resize images, combine images into a PDF, inspect or strip EXIF metadata, create QR codes",
  },
  {
    name: "Data",
    items: "Convert CSV, JSON, XLSX, YAML, TOML, and XML; format JSON; infer TypeScript types",
  },
  {
    name: "Developer tools",
    items: "Convert cURL to fetch, decode Base64 and JWTs, generate hashes and IDs, test regex, explain cron, format SQL",
  },
  {
    name: "Text & generators",
    items: "Create passwords, count words, change text case, make URL slugs, sort lines, and escape strings",
  },
];

function AboutPage() {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">About Switchboard</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          Switchboard is an offline-first, local-only converter toolbox for the browser. It brings the useful little
          tools most people keep hunting for across dozens of websites into one fast, private place.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-2">
          Convert a file, tidy a block of JSON, resize an image, create a QR code, check a regex, turn Markdown into a
          PDF, generate a password, or decode a timestamp. Then get on with your day.
        </p>
        <p className="text-sm leading-relaxed mb-12 font-medium">
          No upload queue. No account. No asking for permission to use a basic utility.
        </p>

        <section className="mb-12 space-y-4 text-sm leading-relaxed">
          <h2 className="text-xl font-semibold tracking-tight">Built for the work between bigger tasks</h2>
          <p className="text-muted-foreground">
            The best tools tend to disappear into your workflow. They solve a small problem quickly, then get out of the
            way.
          </p>
          <p className="text-muted-foreground">
            Switchboard was built for exactly that kind of work: the PDF you need to pull text from, the messy CSV that
            needs converting, the image that needs resizing before you send it, the config file that needs a second
            format, or the piece of code you need to check before a meeting.
          </p>
          <p className="text-muted-foreground">
            Instead of sending those jobs through a rotating cast of one-off websites, Switchboard gives you{" "}
            <span className="text-foreground font-medium">40+ browser tools</span> in a single keyboard-driven
            workspace. Use the command palette with{" "}
            <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[11px] font-mono">⌘K</kbd>{" "}
            or{" "}
            <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[11px] font-mono">
              Ctrl K
            </kbd>
            , jump straight to a tool, do what you need to do, and move on.
          </p>
        </section>

        <section className="mb-12 space-y-4 text-sm leading-relaxed">
          <h2 className="text-xl font-semibold tracking-tight">Private by architecture</h2>
          <p className="text-muted-foreground">A converter should not need custody of your files.</p>
          <blockquote className="border-l-2 border-brand pl-4 text-foreground">
            Your files stay on your device because the conversion happens in your browser.
          </blockquote>
          <p className="text-muted-foreground">
            Switchboard is a Progressive Web App built to work locally. It does not ask you to upload files to a
            Switchboard server, create an account, or hand over an email address. There are no ads and nothing that follows
            you around the web; we only count visits and catch errors, cookie-free (see the Privacy Policy).
          </p>
          <p className="text-muted-foreground">
            Once you have visited it, you can install it and use the toolbox offline. That is handy on a plane, in patchy
            reception, or anytime you would rather not send a sensitive file somewhere just to change its format.
          </p>
          <p className="text-muted-foreground">
            A few optional conveniences, such as pinned tools and recent inputs, are saved in your own browser so the app
            can feel familiar next time. They remain under your control and can be cleared from your browser at any
            point.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold tracking-tight mb-4">Core principles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div className="flex items-start gap-3">
              <ShieldCheck className="size-5 text-accent shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold mb-1">Zero uploads</div>
                <p className="text-muted-foreground text-xs leading-relaxed">Files are processed in your browser.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <WifiOff className="size-5 text-accent shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold mb-1">Works offline</div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Install to your home screen. Use it on a plane.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="size-5 text-accent shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold mb-1">Instant</div>
                <p className="text-muted-foreground text-xs leading-relaxed">No round-trips. As fast as your device.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold tracking-tight mb-3">One toolbox, plenty of jobs</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            Switchboard covers the everyday work of developers, designers, writers, analysts, students, and anyone
            dealing with digital files or text.
          </p>
          <dl className="divide-y divide-border border-y border-border">
            {categories.map((c) => (
              <div key={c.name} className="py-4 sm:flex sm:gap-6">
                <dt className="text-sm font-semibold sm:w-40 sm:shrink-0">{c.name}</dt>
                <dd className="text-sm text-muted-foreground leading-relaxed mt-1 sm:mt-0">{c.items}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted-foreground leading-relaxed mt-5">
            The results are intentionally straightforward. Switchboard helps you do the work, but important output should
            always be checked before you rely on it in production, publish it, or share it.
          </p>
        </section>

        <section className="mb-12 space-y-4 text-sm leading-relaxed">
          <h2 className="text-xl font-semibold tracking-tight">Open source, built in public</h2>
          <p className="text-muted-foreground">
            Switchboard is open source under the{" "}
            <a
              href="https://github.com/vextoapp/switchboardapp/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:underline"
            >
              MIT Licence
            </a>
            . You can inspect the code, raise an issue, suggest a converter, improve the documentation, or contribute
            your own ideas through{" "}
            <a
              href="https://github.com/vextoapp/switchboardapp"
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:underline"
            >
              GitHub
            </a>
            .
          </p>
          <p className="text-muted-foreground">
            It is part of{" "}
            <a
              href="https://vexto.app"
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:underline"
            >
              VextoApps
            </a>
            , an independent collection of free, privacy-first web apps. The shared idea is simple: useful software
            should respect the person using it. A tool can be polished, capable, and genuinely helpful without making
            data collection the cost of entry.
          </p>
        </section>

        <section className="border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Use it your way</h2>
          <p>
            Open Switchboard in a browser, install it if you want, and keep it around for the next time a file format
            gets in your way.
          </p>
          <p>
            Have a question, found a bug, or want another converter?{" "}
            <Link to="/contact" className="text-foreground hover:underline">
              Get in touch
            </Link>{" "}
            or email{" "}
            <a href="mailto:vextoapp@proton.me" className="text-foreground hover:underline">
              vextoapp@proton.me
            </a>
            .
          </p>
          <p>
            Want to support independent, privacy-first tools?{" "}
            <a
              href="https://buymeacoffee.com/vextoapps"
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:underline"
            >
              Support Switchboard
            </a>
            .
          </p>
          <p className="text-xs">Last updated: 31 August 2026.</p>
        </section>
      </div>
      <Footer />
    </div>
  );
}
