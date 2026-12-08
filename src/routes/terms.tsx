import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "../components/Footer";

const DESC =
  "Plain-English Terms and Conditions for Switchboard, the free offline-first browser converter toolbox from VextoApps.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions | Switchboard" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Terms and Conditions | Switchboard" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://switchboard.vexto.app/terms" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/terms" }],
  }),
  component: TermsPage,
});

const glossary: [string, React.ReactNode][] = [
  [
    "Service",
    "Switchboard, available at switchboard.vexto.app, including its tools, website, downloadable PWA experience, and related pages",
  ],
  ["we, us, and our", "VextoApps, the provider of the Service"],
  ["you and your", "Any individual or organisation accessing or using the Service"],
  ["Effective date", "31 August 2026"],
];

function TermsPage() {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Terms and Conditions</h1>
        <p className="text-sm text-muted-foreground mb-8">Effective date: 31 August 2026</p>

        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
          Welcome to Switchboard. These Terms and Conditions set out the rules for using our offline-first, browser-based
          converter toolbox. They are written in plain English because a useful tool should not come with unnecessary
          complexity.
        </p>
        <p className="text-sm leading-relaxed mb-10 font-medium">
          By accessing or using Switchboard, you agree to these Terms. If you do not agree, please do not use the
          Service.
        </p>

        <dl className="divide-y divide-border border-y border-border mb-12 text-sm">
          {glossary.map(([k, v]) => (
            <div key={k} className="py-3 sm:flex sm:gap-6">
              <dt className="font-semibold sm:w-44 sm:shrink-0">{k}</dt>
              <dd className="text-muted-foreground mt-1 sm:mt-0">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-10 text-sm leading-relaxed">
          <section>
            <h2 className="text-base font-semibold mb-2">1. The Service</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Switchboard provides browser-based utilities for converting and working with documents, images, data
                formats, developer tools, and text. The conversion logic is designed to run locally in your browser. The
                Service is free to use and does not require an account.
              </p>
              <p>
                You may use Switchboard for personal, educational, and commercial purposes, provided that your use
                complies with these Terms and all applicable laws.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">2. Your files, text, and output</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Your files, text, and other converter inputs remain yours. We do not claim ownership over them simply
                because you use Switchboard.
              </p>
              <p>
                You are responsible for the content you process and for confirming that you have the right to use it. Do
                not use Switchboard to process, publish, or distribute material that infringes another person's privacy,
                intellectual-property rights, confidentiality obligations, or other legal rights.
              </p>
              <p>
                Switchboard is a practical tool, not a substitute for professional review. You must check important
                output before relying on it. File conversions, OCR, parsing, encoding, formatting, hash generation, and
                other processes can produce unexpected or inaccurate results depending on the source material, format,
                device, browser, and software version.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">3. Use the tool responsibly</h2>
            <p className="text-muted-foreground mb-3">
              Please use Switchboard in a way that is lawful and considerate of others. You must not use the Service to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
              <li>violate any law, regulation, contract, or third-party right;</li>
              <li>
                create, distribute, or facilitate unlawful, fraudulent, deceptive, harassing, hateful, defamatory, or
                harmful content;
              </li>
              <li>
                interfere with, disrupt, damage, overload, or compromise the Service, its hosting infrastructure, or
                another person's access to it;
              </li>
              <li>attempt unauthorised access to systems, data, or networks;</li>
              <li>use the Service to evade security controls, platform moderation, or lawful restrictions; or</li>
              <li>scrape, automate, or reproduce the Service at a scale that harms its availability or operation.</li>
            </ul>
            <p className="text-muted-foreground mt-3">
              We may restrict or stop access where we reasonably believe use of the Service creates harm, risk, or a
              breach of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">4. Local data and share links</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Switchboard may save tool preferences, recent activity, and last inputs locally in your browser. That
                data can disappear if you clear browser data, use private browsing, change devices, remove the installed
                app, reset your browser, or encounter a device issue. We cannot restore local data because it is not
                stored on our servers.
              </p>
              <p>
                If a tool creates a shareable URL containing encoded state, you are responsible for checking it before
                sharing. Do not include confidential, private, sensitive, or identifying content in a link that may be
                seen by others.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">5. Availability and changes</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Switchboard is provided free of charge on an <span className="text-foreground font-medium">"as is"</span>{" "}
                and <span className="text-foreground font-medium">"as available"</span> basis. We aim to keep the Service
                useful, quick, and private, but we do not promise that it will always be available, uninterrupted,
                error-free, secure, compatible with every device, or suitable for every purpose.
              </p>
              <p>
                We may update, add, remove, pause, or discontinue any tool, feature, route, or part of the Service at any
                time. We are not required to maintain a particular converter, output format, version, or browser-storage
                structure indefinitely.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">6. No warranties</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                To the maximum extent permitted by law, VextoApps disclaims all warranties, whether express, implied,
                statutory, or otherwise. This includes warranties of merchantability, fitness for a particular purpose,
                availability, non-infringement, compatibility, and accuracy.
              </p>
              <p>
                Nothing in these Terms excludes, restricts, or modifies any rights or remedies that cannot lawfully be
                excluded under the Australian Consumer Law or other applicable consumer-protection laws.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">7. Limitation of liability</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                To the maximum extent permitted by law, VextoApps will not be liable for any indirect, incidental,
                special, consequential, exemplary, or punitive loss or damage arising from or connected with your use of,
                or inability to use, the Service.
              </p>
              <p>
                This includes loss of files, local browser data, snippets, settings, business opportunities, profits,
                goodwill, reputation, or data; errors in generated output; formatting differences across third-party
                software; and loss caused by a third-party service, device, browser, network, or platform.
              </p>
              <p>Where liability cannot lawfully be excluded, it is limited to the minimum extent permitted by law.</p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">8. Intellectual property and open source</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                The Switchboard name, logo, website design, copy, and other original materials in the Service are owned
                by or licensed to VextoApps and are protected by applicable intellectual-property laws. You may not use
                these materials in a way that suggests endorsement by VextoApps without prior written permission.
              </p>
              <p>
                The Switchboard codebase is available under the{" "}
                <a
                  href="https://github.com/vextoapp/switchboardapp/blob/main/LICENSE"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-foreground hover:underline"
                >
                  MIT Licence
                </a>
                . Your rights to use, copy, modify, and distribute code covered by that licence are governed by its
                terms. These Terms do not take away any rights the MIT Licence gives you.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">9. Third-party names, sites, and services</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Switchboard may refer to third-party platforms, file formats, libraries, or services to describe
                compatible tools. Those names belong to their respective owners. A reference does not mean Switchboard is
                affiliated with, endorsed by, sponsored by, or approved by that third party.
              </p>
              <p>
                The Service may link to external websites, including GitHub and Buy Me a Coffee. External sites operate
                under their own terms and privacy policies. We are not responsible for their content, availability, or
                practices.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">10. Voluntary support</h2>
            <p className="text-muted-foreground">
              You may choose to support the work behind Switchboard through Buy Me a Coffee. Support is completely
              voluntary. It does not create a subscription, guarantee future features or support, provide ownership
              rights, or form a separate agreement unless we explicitly say so at the time.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">11. Changes to these Terms</h2>
            <p className="text-muted-foreground">
              We may revise these Terms when the Service changes or legal requirements develop. The current version will
              be published on this page with an updated effective date. By continuing to use Switchboard after revised
              Terms take effect, you agree to the updated version.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">12. Governing law</h2>
            <p className="text-muted-foreground">
              These Terms are governed by the laws of{" "}
              <span className="text-foreground font-medium">New South Wales, Australia</span>, and the applicable laws of
              Australia. You and VextoApps submit to the exclusive jurisdiction of the courts of New South Wales and
              courts entitled to hear appeals from them, except where applicable law requires otherwise.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">13. Contact</h2>
            <p className="text-muted-foreground">
              Questions about these Terms can be sent to{" "}
              <a
                href="mailto:vextoapp@proton.me?subject=Switchboard%20terms%20question"
                className="text-foreground hover:underline"
              >
                vextoapp@proton.me
              </a>{" "}
              with the subject line <span className="text-foreground font-medium">Switchboard Terms</span>.
            </p>
          </section>

          <section className="border-t border-border pt-8 text-muted-foreground space-y-3">
            <p>
              Need help with Switchboard? Visit{" "}
              <Link to="/contact" className="text-foreground hover:underline">
                Contact
              </Link>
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
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
