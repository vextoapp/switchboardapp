import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "../components/Footer";

const DESC =
  "How Switchboard handles information: conversions run locally in your browser, with no accounts, no uploads and no cookies. We count visits and catch errors without ever seeing your files or text.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Switchboard" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Privacy Policy | Switchboard" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://switchboard.vexto.app/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/privacy" }],
  }),
  component: PrivacyPage,
});

const details: [string, React.ReactNode][] = [
  ["Service", "Switchboard, including switchboard.vexto.app, its converter tools, and related pages (the Service)"],
  ["Provider", "VextoApps"],
  ["Effective date", "8 December 2026"],
  [
    "Privacy contact",
    <a
      href="mailto:vextoapp@proton.me?subject=Switchboard%20privacy%20question"
      className="text-foreground hover:underline"
    >
      vextoapp@proton.me
    </a>,
  ],
  ["Governing location", "New South Wales, Australia"],
];

const localData: [string, string, string][] = [
  [
    "Pinned tools",
    "Keeps up to 12 favourite tools available in your sidebar and home screen",
    "Unpin tools or clear Switchboard site data in your browser",
  ],
  [
    "Recent tools",
    "Helps you return to tools you used recently",
    "Clear Switchboard site data in your browser",
  ],
  [
    "Last input per tool",
    "Lets a tool remember recent text or input, subject to a local size cap",
    "Clear the input, use private browsing, or clear Switchboard site data",
  ],
  [
    "PWA cache",
    "Stores the app code needed to make Switchboard available offline",
    "Clear Switchboard site data or remove the installed app",
  ],
];

function PrivacyPage() {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Effective date: 8 December 2026</p>

        <p className="text-lg leading-relaxed mb-4 font-medium">
          Switchboard is built on a simple belief: converting a file should not mean handing the file to someone else.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          This Privacy Policy explains how information is handled when you use Switchboard. The short version is that
          your conversions run locally in your browser. Switchboard does not require accounts, does not collect uploaded
          files because there are no uploads, and has no advertising or behavioural tracking. We count visits and catch
          errors in a cookie-free way that never includes your files or text (section 6).
        </p>
        <blockquote className="border-l-2 border-brand pl-4 text-sm mb-10">
          We built a toolbox for your files and text, not a system for collecting them.
        </blockquote>

        <dl className="divide-y divide-border border-y border-border mb-12 text-sm">
          {details.map(([k, v]) => (
            <div key={k} className="py-3 sm:flex sm:gap-6">
              <dt className="font-semibold sm:w-44 sm:shrink-0">{k}</dt>
              <dd className="text-muted-foreground mt-1 sm:mt-0">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-10 text-sm leading-relaxed">
          <section>
            <h2 className="text-base font-semibold mb-2">1. The information Switchboard does not collect</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                You do not need an account to use Switchboard. We do not ask for your name, email address, password,
                phone number, payment details, or social-media profile.
              </p>
              <p>
                Files, images, documents, text, and converter inputs you use in Switchboard are processed locally in your
                browser. The Service does not provide an upload endpoint for those inputs, store them in a Switchboard
                database, or send them to VextoApps for conversion.
              </p>
              <p>
                Switchboard does not run advertising scripts, tracking pixels, or cookies. It does not sell, rent, or
                share user files or converter inputs because it does not receive them. Even the OCR engine and fonts
                are served from switchboard.vexto.app itself, so using a tool sends nothing to another company.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">2. Information saved in your browser</h2>
            <p className="text-muted-foreground mb-4">
              Some features use your browser's local storage to make the toolbox more convenient. This information stays
              on your device and is not accessible to VextoApps.
            </p>
            <div className="divide-y divide-border border-y border-border">
              {localData.map(([name, why, control]) => (
                <div key={name} className="py-4">
                  <div className="font-semibold">{name}</div>
                  <p className="text-muted-foreground mt-1">{why}</p>
                  <p className="text-muted-foreground text-xs mt-1">Your control: {control}</p>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground mt-4">
              Local data can disappear if you clear browser data, use private browsing, change devices, reset your
              browser, or experience a device problem. We cannot recover it because it never reaches our systems.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">3. Clipboard access</h2>
            <p className="text-muted-foreground">
              Some tools let you paste from, or copy to, your clipboard. These actions happen only when you choose them.
              Clipboard access is handled by your browser under its own permission settings. Switchboard does not receive
              clipboard content on a server.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">4. Shareable links</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Some converter tools may let you create a share link using data encoded after the # symbol in the URL.
                This happens locally. URL fragments are generally handled by your browser and are not sent with the
                standard page request to the website server.
              </p>
              <p>
                Even so, share links can expose their content to anyone who receives the link, sees a screenshot, has
                access to browser history, or uses the device. Please do not create or share a link containing personal,
                confidential, sensitive, or identifying information.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">5. Hosting and technical logs</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Switchboard is hosted on Cloudflare Pages. Like most websites, the hosting layer may
                process limited technical request information such as IP address, browser and device information,
                requested pages, timestamps, and security-related events. This processing helps deliver the site, prevent
                abuse, maintain reliability, and meet applicable legal obligations.
              </p>
              <p>
                VextoApps keeps no server logs of its own, and we do not use hosting information to profile you, run
                targeted advertising, or build a behavioural history.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">6. Visit counts and error reports</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                We use two small, cookie-free services to know whether Switchboard is used and working. Neither receives
                your files, file names or text, neither keeps your IP address for us, and neither follows you to other
                websites.
              </p>
              <p>
                <span className="text-foreground font-medium">Lighthouse (by VextoApps)</span> receives the page path,
                the referring site, your screen width, and two anonymous events: that you gave a tool some input, and
                that you copied or downloaded a result, each with the tool's page path. It sets no cookies and stores
                nothing on your device.
              </p>
              <p>
                <span className="text-foreground font-medium">Sentry</span> receives error reports when something
                breaks: the error message, where in the code it happened, the page address without its query string or
                #share link, and your browser and operating system. No IP address, cookies, headers or inputs.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">7. How information is used and shared</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                The limited technical information described in sections 5 and 6 is used only to
                deliver, protect, and maintain the Service. VextoApps does not sell or share personal information for
                cross-context behavioural advertising.
              </p>
              <p>
                We may disclose information where required to comply with applicable law, a lawful request, court order,
                or to protect the rights, safety, and security of VextoApps, users, or others. As the Service has no
                user-content database, there is no stored conversion content for us to provide.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">8. Your privacy choices and rights</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                You control local Switchboard data through your browser. You can clear the relevant site data, remove the
                installed app, or use private browsing if you do not want information retained locally.
              </p>
              <p>
                If you are in the European Economic Area, the United Kingdom, California, Australia, or another location
                with privacy rights, you may contact us at{" "}
                <a
                  href="mailto:vextoapp@proton.me?subject=Switchboard%20privacy%20question"
                  className="text-foreground hover:underline"
                >
                  vextoapp@proton.me
                </a>
                . We will respond in good faith to questions or requests. Please understand that we cannot access,
                export, amend, or delete files and text that remain only in your browser, and hosting providers may
                retain limited technical logs under their own security and legal requirements.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">9. Children</h2>
            <p className="text-muted-foreground">
              Switchboard is a general-audience utility and is not directed to children under 13. We do not knowingly
              collect personal information from children through the Service. If you believe a child has sent personal
              information directly to us by email, please let us know and we will address the matter promptly.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">10. Security and limitations</h2>
            <div className="text-muted-foreground space-y-3">
              <p>
                Switchboard's local-first design reduces the need for your conversion inputs to leave your device. It
                does not remove every privacy or security risk. Your device, browser, browser extensions, local network,
                operating system, and third-party services used to share files or links are outside our control.
              </p>
              <p>
                Keep your device secure and check important output before relying on it. Do not process sensitive content
                on a shared or compromised device.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">11. Changes to this policy</h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy as Switchboard evolves or legal requirements change. The latest version
              will be published on this page with an updated effective date. Where a material change is appropriate to
              highlight, we will make that clear.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">12. Contact us</h2>
            <p className="text-muted-foreground">
              For privacy questions or concerns, email{" "}
              <a
                href="mailto:vextoapp@proton.me?subject=Switchboard%20privacy%20question"
                className="text-foreground hover:underline"
              >
                vextoapp@proton.me
              </a>{" "}
              with the subject line <span className="text-foreground font-medium">Switchboard Privacy</span>.
            </p>
          </section>

          <section className="border-t border-border pt-8 text-muted-foreground space-y-3">
            <p>
              Have a general question? Visit{" "}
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
