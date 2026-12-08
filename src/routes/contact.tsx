import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "../components/Footer";
import { Mail, Bug, Lightbulb, Scale, Heart } from "lucide-react";

const DESC =
  "Contact the Switchboard team by email or GitHub for support, bug reports, feature ideas, and privacy or legal questions.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Switchboard" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Contact | Switchboard" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://switchboard.vexto.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/contact" }],
  }),
  component: ContactPage,
});

const channels = [
  {
    icon: Mail,
    title: "General question or support",
    href: "mailto:vextoapp@proton.me?subject=Switchboard%20support",
    label: "vextoapp@proton.me",
  },
  {
    icon: Bug,
    title: "Report a bug",
    href: "mailto:vextoapp@proton.me?subject=Switchboard%20bug%20report",
    label: "Email a bug report",
    secondary: { href: "https://github.com/vextoapp/switchboardapp/issues", label: "or open an issue on GitHub" },
  },
  {
    icon: Lightbulb,
    title: "Suggest a converter or feature",
    href: "mailto:vextoapp@proton.me?subject=Switchboard%20feature%20request",
    label: "Send a feature idea",
    secondary: { href: "https://github.com/vextoapp/switchboardapp", label: "or contribute on GitHub" },
  },
  {
    icon: Scale,
    title: "Privacy or legal question",
    href: "mailto:vextoapp@proton.me?subject=Switchboard%20privacy%20or%20legal%20question",
    label: "vextoapp@proton.me",
  },
];

const socials = [
  { label: "X — @msyed_", href: "https://x.com/msyed_" },
  { label: "GitHub — github.com/vextoapp", href: "https://github.com/vextoapp" },
  { label: "LinkedIn — VextoApps", href: "https://www.linkedin.com/company/vextoapps" },
  { label: "Instagram — @vextoapps", href: "https://www.instagram.com/vextoapps/" },
];

function ContactPage() {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Contact Switchboard</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-3">
          Switchboard is built to be quiet, useful, and easy to leave alone until you need it. Still, the best
          improvements usually start with a real person saying, “this bit could work better”.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-10">
          If something is broken, unclear, missing, or surprisingly useful, I would love to hear from you.
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-semibold tracking-tight mb-3">Get in touch</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            The simplest way to reach us is by email. Switchboard does not use an embedded contact form, so your message
            stays between you and your email provider rather than passing through another form service.
          </p>

          <div className="space-y-3">
            {channels.map((c) => (
              <div
                key={c.title}
                className="flex items-start gap-3 p-4 sm:p-5 bg-card border border-border rounded-2xl"
              >
                <div className="size-10 rounded-lg bg-brand-soft text-brand grid place-items-center shrink-0">
                  <c.icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm">{c.title}</div>
                  <div className="text-sm text-muted-foreground">
                    <a href={c.href} className="text-foreground hover:underline break-words">
                      {c.label}
                    </a>
                    {c.secondary && (
                      <>
                        {" "}
                        <a
                          href={c.secondary.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="hover:text-foreground hover:underline"
                        >
                          {c.secondary.label}
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mt-5">
            A useful bug report includes the tool you were using, what you expected to happen, what actually happened,
            and your browser or device. Screenshots and sample files can help, but please remove any sensitive,
            confidential, or personal information before you send them.
          </p>
        </section>

        <section className="mb-12 space-y-4 text-sm leading-relaxed">
          <h2 className="text-xl font-semibold tracking-tight">Open source and contributions</h2>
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
            . If you would like to inspect the code, improve the docs, fix something, or add a new tool, the{" "}
            <a
              href="https://github.com/vextoapp/switchboardapp"
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:underline"
            >
              Switchboard GitHub repository
            </a>{" "}
            is the best place to start.
          </p>
          <p className="text-muted-foreground">
            The project has room for all kinds of useful contributions: a thoughtful issue, a clear bug report, a
            documentation fix, a new converter, or a small improvement that makes the interface easier for someone else
            to use.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold tracking-tight mb-3">Follow VextoApps</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Switchboard is part of{" "}
            <a
              href="https://vexto.app"
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:underline"
            >
              VextoApps
            </a>
            , an independent collection of free, privacy-first web apps. Follow along for build-in-public updates, new
            tools, and occasional useful experiments.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="tap flex items-center gap-2 rounded-xl border border-border bg-surface-muted px-3 py-2.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12 space-y-3 text-sm leading-relaxed">
          <h2 className="text-xl font-semibold tracking-tight">A quick privacy reminder</h2>
          <p className="text-muted-foreground">
            Switchboard processes files and conversion inputs locally in your browser. We cannot see the local files or
            text you work with, and we cannot recover anything that gets cleared from your device.
          </p>
          <p className="text-muted-foreground">
            Please avoid including sensitive information when writing to us unless it is essential to resolving a
            problem. For more detail, read the{" "}
            <Link to="/privacy" className="text-foreground hover:underline">
              Privacy Policy
            </Link>
            . You can also review the{" "}
            <Link to="/terms" className="text-foreground hover:underline">
              Terms and Conditions
            </Link>
            .
          </p>
        </section>

        <section className="border-t border-border pt-8 text-sm leading-relaxed">
          <h2 className="text-xl font-semibold tracking-tight mb-3">Support Switchboard</h2>
          <p className="text-muted-foreground mb-5">
            If Switchboard has helped you get through a fiddly conversion, untangle a file, or save a few tabs from your
            browser, you can support the independent work behind it. It is never expected, but it helps keep useful,
            privacy-first tools free.
          </p>
          <a
            href="https://buymeacoffee.com/vextoapps"
            target="_blank"
            rel="noreferrer noopener"
            className="tap inline-flex items-center gap-2 rounded-xl border border-border bg-surface-muted hover:bg-brand hover:text-brand-foreground hover:border-transparent px-4 py-2.5 text-sm font-medium transition-colors"
          >
            <Heart className="size-4" aria-hidden="true" />
            Support Switchboard
          </a>
          <p className="text-xs text-muted-foreground mt-6">
            Switchboard is a VextoApps project. Last updated: 31 August 2026.
          </p>
        </section>
      </div>
      <Footer />
    </div>
  );
}
