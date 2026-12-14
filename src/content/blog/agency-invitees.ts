import { cards, list, note, p, steps, table, type BlogPost } from "@/lib/content";

export const postAgencyInvitees: BlogPost = {
  slug: "chamet-agency-invitees",
  category: "Agency basics",
  published: "2026-12-01",
  updated: "2026-12-14",
  readingMinutes: 8,
  excerpt:
    "How a Chamet agency invites, tracks and onboards hosts and agents safely: the invite flow, record-keeping, early support and the mistakes that cost you a team.",
  keywords: ["chamet agency invitees", "chamet agency host onboarding", "chamet agency invite link", "chamet agency host management", "chamet agency registration", "chamet agency team building"],
  quickAnswer:
    "A healthy agency grows by clear invitations, honest expectations and careful records. Share the right invite link, explain the role and the split before anyone registers, track who joins and when, and support new hosts through their first two weeks. Avoid fees, pressure and vague promises.",
  sections: [
    {
      id: "invite-flow",
      heading: "The invite flow, step by step",
      blocks: [
        p("The invite is the first impression of your agency. A clear, low-pressure invitation sets the tone for everything that follows. A confusing or pushy one filters in the wrong people and filters out the right ones."),
        steps([
          "Open the agency dashboard and locate the host or agent invite link.",
          "Copy the link and send it through a channel you control, such as WhatsApp.",
          "Tell the recipient exactly which role the link creates.",
          "Explain the registration steps and the time it takes.",
          "Share what support you provide and on what schedule.",
          "Ask them to confirm once registration is complete.",
        ]),
        note("The agency registration page and the host registration page are different routes. Send the link that matches the role you are inviting for; mixing them up wastes everyone's time."),
        p("Keep the message short and factual. A long pitch reads as pressure. The goal is to help someone take the next step, not to sell them a dream."),
      ],
    },
    {
      id: "role-clarity",
      heading: "Explaining the role before registration",
      blocks: [
        p("Most early dropouts happen because expectations were never set. Before someone registers, they should understand what the role involves, how money moves and what support they can expect."),
        table(
          ["Topic", "What to clarify", "Why it matters"],
          [
            ["Role", "Host streams; agent recruits and supports", "Avoids confusion about duties"],
            ["Earnings", "How Beans convert and when payouts happen", "Prevents income surprises"],
            ["Split", "Commission or support fee, in writing", "Protects both sides"],
            ["Schedule", "Expected live hours and consistency", "Sets realistic effort"],
            ["Support", "What you provide and when", "Builds trust early"],
            ["Exit", "How someone leaves the agency", "Reduces fear of joining"],
          ],
          "Role clarity checklist",
        ),
        p("Write the split and the support terms down and share them before registration. A verbal promise is forgotten under pressure; a written note is not."),
        p("Do not promise a fixed income or a guaranteed number of viewers. Those are not yours to promise and they set up a conflict you cannot win. For the host versus agency decision, read [Chamet agency vs host account](/blog/chamet-agency-vs-host-account/)."),
      ],
    },
    {
      id: "tracking",
      heading: "Tracking invitees and new hosts",
      blocks: [
        p("An agency that cannot answer 'who joined and when' cannot support its team. Keep a simple ledger from day one, even if it is a spreadsheet."),
        list([
          "Record the invite date, the channel used and the role invited.",
          "Log the registration confirmation date and the account name.",
          "Note the first stream date and the host's chosen schedule.",
          "Track early milestones: profile complete, first stream, first payout.",
          "Record any support given and the date.",
          "Flag anyone who has not streamed within an agreed window.",
        ]),
        p("A weekly review of this ledger takes twenty minutes and prevents people from disappearing silently. A host who has not streamed in two weeks is not a lost cause, but they need a check-in before they become one."),
        p("Do not collect identity documents you do not need. Store only what the task requires and delete it when it is no longer needed. For privacy expectations, read [Is Chamet safe?](/blog/is-chamet-safe/)."),
      ],
    },
    {
      id: "onboarding",
      heading: "Onboarding new hosts under your agency",
      blocks: [
        p("Registration is not onboarding. A host who registers and then hears nothing for a week is likely to lose interest or find another agency. The first two weeks decide whether they stay."),
        steps([
          "Welcome them by name and confirm their account is active.",
          "Share the profile and setup guides they need.",
          "Agree on a first-stream date within the first week.",
          "Offer a short call or chat to answer questions.",
          "Review their profile and suggest one or two improvements.",
          "Check in after their first stream and their first payout.",
        ]),
        cards([
          { title: "Week 1", text: "Profile complete, setup tested, first stream scheduled." },
          { title: "Week 2", text: "First stream done, feedback given, schedule confirmed." },
          { title: "Week 3", text: "Consistency building; support questions handled." },
          { title: "Week 4", text: "First payout cycle reviewed together." },
        ]),
        p("Be honest about your availability. A host who expects daily support and receives weekly replies will leave. State your response time and keep it."),
      ],
    },
    {
      id: "record-keeping",
      heading: "Record-keeping and payments",
      blocks: [
        p("Agencies handle other people's money, which raises the stakes. A simple, consistent ledger protects both sides and makes tax questions answerable."),
        list([
          "Pay from one business account, not a personal wallet, so the trail is clear.",
          "Record each host payout with date, amount, method and purpose.",
          "Do not ask hosts to send money to unlock a withdrawal.",
          "Do not hold identity documents longer than the task needs.",
          "Agree the split and the payout date in writing before the first stream.",
        ]),
        p("A dated record resolves disputes faster than a chat screenshot. If a host later questions a payment, the ledger answers it in minutes."),
        note("An agency that charges an upfront fee to register or to 'activate' an account is the pattern readers are warned about. Registration is free; keep money flowing toward your hosts, not away from them."),
      ],
    },
    {
      id: "mistakes",
      heading: "Mistakes that cost you a team",
      blocks: [
        table(
          ["Mistake", "Why it hurts", "Better approach"],
          [
            ["Vague promises", "Trust breaks when reality differs", "Write terms before registration"],
            ["Mixing invite links", "Wrong role, wasted effort", "Match link to role every time"],
            ["No follow-up", "Hosts drift and leave", "Check in weekly for the first month"],
            ["Upfront fees", "Scam signal, legal risk", "Never charge to join"],
            ["Holding documents", "Privacy risk and resentment", "Collect only what is needed"],
            ["Ignoring early problems", "Small issues become exits", "Address in the first week"],
          ],
          "Agency mistakes to avoid",
        ),
        p("Growth is slower than it looks on social media. An agency that adds two reliable hosts a month and keeps them is healthier than one that signs twenty and loses eighteen."),
        p("For registration flows, read [Chamet agency registration](/chamet-agency-registration/) and [host registration](/chamet-host-registration/). For commission details, read [Chamet agency commission explained](/blog/chamet-agency-commission-explained/)."),
      ],
    },
  ],
  faqs: [
    { q: "How does a Chamet agency invite a new host?", a: "Copy the host invite link from the agency dashboard and share it through a channel you control, such as WhatsApp, with a short factual message about the role." },
    { q: "Should the invite link go to the agency or host registration page?", a: "Match the link to the role. Use the host invite link for hosts and the agent invite link for agents; mixing them wastes everyone's time." },
    { q: "What should I explain before someone registers?", a: "The role, how earnings work, the commission split in writing, the expected schedule, the support you provide and how someone can leave." },
    { q: "Should an agency charge a registration fee?", a: "No. Registration is free. Charging a fee is a scam signal and creates legal and trust problems." },
    { q: "How should I track new hosts?", a: "Keep a simple ledger with invite date, registration date, first stream date, milestones and support given. Review it weekly." },
    { q: "How long should onboarding take?", a: "Aim for profile complete and a first stream within the first week, with check-ins through the first month." },
    { q: "What if a new host stops streaming?", a: "Check in before assuming they have quit. Often the issue is technical or scheduling; early support saves more hosts than recruitment does." },
    { q: "How do I handle host payouts safely?", a: "Pay from one business account, record each payout with date, amount, method and purpose, and agree the split in writing before the first stream." },
  ],
  related: [
    { href: "/chamet-agency-registration/", label: "Agency registration" },
    { href: "/blog/chamet-agency-commission-explained/", label: "Agency commission explained" },
    { href: "/blog/chamet-agency-vs-host-account/", label: "Agency vs host account" },
  ],
};
