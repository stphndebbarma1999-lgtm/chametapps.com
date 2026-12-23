import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq, type FaqItem } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { PageSchema } from "@/components/PageSchema";
import { Section, SectionHeading } from "@/components/Section";
import { WaveDivider } from "@/components/WaveDivider";
import { pageMetadata } from "@/lib/routes";

export const metadata = pageMetadata("guides");

const CENTRES = [
  {
    id: "app",
    title: "App Centre",
    intro: "Start with the correct account and a safe installation route.",
    links: [
      ["/chamet-app-download/", "Chamet app download and login"],
      ["/blog/chamet-app-download-install/", "Android and iPhone install fixes"],
      ["/blog/chamet-app-not-working/", "App crashes, loading and camera problems"],
    ],
  },
  {
    id: "host",
    title: "Host Centre",
    intro: "Create, verify and prepare a host account for live activity.",
    links: [
      ["/chamet-host-registration/", "Host registration and profile setup"],
      ["/blog/chamet-host-levels-feature-access/", "Host levels and feature access"],
      ["/blog/chamet-host-profile-tips/", "Host profile tips"],
      ["/blog/chamet-host-first-stream/", "First-stream checklist"],
      ["/blog/chamet-host-live-setup/", "Camera, mic, light and network setup"],
    ],
  },
  {
    id: "agency",
    title: "Agency Centre",
    intro: "Understand agency access, reports, invitees and commission.",
    links: [
      ["/chamet-agency-registration/", "Agency registration"],
      ["/chamet-agency-login/", "Agency login and dashboard"],
      ["/blog/chamet-agency-commission-explained/", "Commission and reports"],
      ["/blog/chamet-agency-invitees/", "Invite hosts and agents"],
    ],
  },
  {
    id: "payments",
    title: "Payments Centre",
    intro: "Follow money through each stage from Beans to your payout method.",
    links: [
      ["/chamet-withdrawal/", "Withdrawal overview"],
      ["/chamet-host-withdrawal/", "Host withdrawal"],
      ["/chamet-agency-withdrawal/", "Agency withdrawal"],
      ["/metwallet-withdrawal/", "MetWallet cash out"],
      ["/chamet-beans-to-rupees-calculator/", "Beans-to-rupees estimate"],
      ["/blog/chamet-withdrawal-pending/", "Pending-withdrawal checks"],
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting Centre",
    intro: "Diagnose the failing screen before retrying or sending support details.",
    links: [
      ["/chamet-help/", "Registration and withdrawal help"],
      ["/blog/chamet-agency-login-problems/", "Agency login fixes"],
      ["/blog/chamet-host-verification-failed/", "Host verification failures"],
      ["/blog/chamet-account-banned/", "Restrictions and appeals"],
      ["/blog/chamet-customer-care-number/", "Real support versus scams"],
    ],
  },
  {
    id: "safety",
    title: "Safety Centre",
    intro: "Protect your account, identity, money and privacy.",
    links: [
      ["/blog/is-chamet-safe/", "Privacy and scam risks"],
      ["/blog/chamet-agency-near-me/", "Agency verification checks"],
      ["/blog/chamet-coins-price/", "Coin packs and gift scams"],
      ["/blog/chamet-viewer-interactions/", "Live-chat boundaries"],
      ["/disclaimer/", "Independent guide and referral disclosure"],
    ],
  },
] as const;

const FAQ: FaqItem[] = [
  {
    q: "Which guide should I read first?",
    text: "Choose the centre for the role or problem you have: App for installation, Host or Agency for setup, Payments for balances and cash out, Troubleshooting for an error, and Safety for privacy or scam checks.",
  },
  {
    q: "Do I need to join an agency?",
    text: "No. Reading the guides is free and does not require registration. Chamet describes agency membership as optional; a host or agent should join only if the support and invitation relationship is clear.",
  },
];

export default function GuidesPage() {
  return (
    <>
      <Hero page="guides" hero="help" title="Chamet Guide Centres" accent="Find the right next step">
        <p>
          Six topic centres group the existing Chamet registration, app, payment and safety guides. Start with your role or the screen you reached.
        </p>
      </Hero>
      <PageSchema page="guides" />
      <Breadcrumbs page="guides" />
      <WaveDivider />
      <Section tone="surface" labelledBy="centres">
        <SectionHeading id="centres" accent="Organised by task">
          Choose a Guide Centre
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2" data-reveal-stagger>
          {CENTRES.map((centre) => (
            <article key={centre.id} id={centre.id} className="card">
              <h2 className="text-xl">{centre.title}</h2>
              <p className="mt-2 text-body">{centre.intro}</p>
              <ul className="mt-4 space-y-2">
                {centre.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-lavender underline underline-offset-4">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <Section labelledBy="faq">
        <Faq id="faq" heading="Guide Centre Questions" items={FAQ} />
      </Section>
    </>
  );
}
