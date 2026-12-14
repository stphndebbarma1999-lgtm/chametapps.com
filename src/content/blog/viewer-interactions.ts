import { cards, list, note, p, steps, table, type BlogPost } from "@/lib/content";

export const postViewerInteractions: BlogPost = {
  slug: "chamet-viewer-interactions",
  category: "Safety",
  published: "2026-12-01",
  updated: "2026-12-14",
  readingMinutes: 7,
  excerpt:
    "Chat etiquette, gift rules and boundaries for Chamet hosts and viewers: how to handle comments, gifts, private requests and uncomfortable moments during a live stream.",
  keywords: ["chamet viewer interactions", "chamet chat etiquette", "chamet gift rules", "chamet host boundaries", "chamet live stream chat", "chamet viewer safety"],
  quickAnswer:
    "Good Chamet interactions are warm, clear and bounded. Acknowledge viewers by name, keep chat in the public room, treat gifts as appreciation rather than obligation, and use a short, rehearsed boundary for personal requests. End contact that crosses a line and report threats.",
  sections: [
    {
      id: "chat-etiquette",
      heading: "Chat etiquette while streaming",
      blocks: [
        p("A live room is a conversation, not a broadcast. Viewers stay when they feel seen and leave when they feel ignored or shouted at. The host sets the tone in the first minute."),
        list([
          "Greet arrivals by name and ask a simple question.",
          "Read comments aloud so late arrivals can follow.",
          "Keep your voice steady and avoid talking over viewers.",
          "Thank people for thoughtful comments, not just for gifts.",
          "Avoid arguing with a single viewer in front of the room.",
          "End the stream on time rather than letting it drag.",
        ]),
        p("Silence is fine. You do not need to fill every second. A pause after a question gives viewers time to type, and a room that breathes feels more comfortable than one that never stops."),
        p("If a topic makes you uncomfortable, change it without apologising at length. A simple redirect keeps the room light and protects your boundaries."),
      ],
    },
    {
      id: "gift-rules",
      heading: "Gifts: receiving and responding",
      blocks: [
        p("Gifts are appreciation, not a salary. Treat them as a bonus that funds your time rather than a debt you owe. This mindset keeps you from chasing gifts at the cost of your content and your safety."),
        table(
          ["Situation", "Healthy response", "Risk to avoid"],
          [
            ["Small gift", "Thank by name and continue the topic", "Stopping the stream to chase more"],
            ["Large gift", "Acknowledge warmly, keep composure", "Making promises you cannot keep"],
            ["Repeated gifting", "Check in on the person kindly", "Encouraging overspending"],
            ["Gift with a request", "Decline politely and redirect", "Trading access for money"],
            ["Gift followed by pressure", "End contact and report", "Negotiating boundaries"],
          ],
          "Gift response guide",
        ),
        p("Never promise private contact, personal details or off-platform interaction in exchange for a gift. That converts a public stream into a transaction you cannot control and often leads to demands that escalate."),
        note("If a viewer's spending worries you, say so kindly. A short line such as 'please take care of your budget' protects both of you and signals that you are not chasing money."),
      ],
    },
    {
      id: "boundaries",
      heading: "Boundaries that protect you",
      blocks: [
        p("Boundaries work best when they are decided in advance and stated plainly. Improvising under pressure leads to either over-sharing or freezing. Rehearse two or three lines you can use without thinking."),
        steps([
          "Decide in advance which topics are off-limits.",
          "Prepare a short, friendly redirect for personal questions.",
          "Keep your full name, location and contact details private.",
          "Decline private calls and off-platform chats politely.",
          "Use the block and report tools for harassment.",
          "End the stream if a situation escalates.",
        ]),
        p("A boundary stated calmly is not rudeness. 'I keep that private, but I am happy to talk about music' is enough. You do not owe an explanation or a justification."),
        p("If someone records or screenshots without consent, do not escalate in the room. Report through the app and stop sharing further personal detail. For broader safety guidance, read [Is Chamet safe?](/blog/is-chamet-safe/)."),
      ],
    },
    {
      id: "viewer-side",
      heading: "Advice for viewers sending gifts",
      blocks: [
        p("Viewers face a different set of risks, mostly about spending and boundaries. The rules are simple but easy to break in the moment, especially during an engaging stream."),
        list([
          "Set a monthly spending limit before you open the app, not during a stream.",
          "Never send money to a host's personal account to support them off-platform.",
          "Treat requests for a loan, gift card or courier fee as a red flag.",
          "Do not share your address, workplace or documents in a private chat.",
          "Remember that a stream is public: screenshots travel.",
        ]),
        p("Impulse spending is the quiet risk. A gift that feels small in coins can add up across a month, and a live room is designed to make the next gift feel natural. Check your purchase history once a month; if the total surprises you, lower the limit rather than relying on willpower."),
        p("If someone threatens to publish a private conversation, stop replying, save the evidence and report the account. Paying to keep a secret rarely ends the demand and confirms that the threat works."),
      ],
    },
    {
      id: "difficult-moments",
      heading: "Handling difficult moments",
      blocks: [
        p("Every host eventually faces an awkward or hostile moment. Preparation matters more than improvisation. Decide your response in advance and keep it short."),
        cards([
          { title: "Harassment", text: "Block and report; do not argue or justify yourself." },
          { title: "Overspending viewer", text: "Gently suggest a budget and move on." },
          { title: "Personal question", text: "Use a rehearsed boundary and redirect." },
          { title: "Off-platform request", text: "Decline politely; never share contact details." },
          { title: "Threat", text: "End the stream, save evidence and report." },
          { title: "Quiet room", text: "Continue steadily; do not apologise." },
        ]),
        p("If a viewer becomes threatening, end the stream immediately. You do not owe anyone an explanation for closing your own room. Report through the app and, where appropriate, to the police."),
        p("For scam patterns around live-streaming work, read [Chamet customer care number](/blog/chamet-customer-care-number/) and [Is Chamet safe?](/blog/is-chamet-safe/)."),
      ],
    },
    {
      id: "after-the-stream",
      heading: "After the stream: review and reset",
      blocks: [
        p("A short review after each session keeps small problems from becoming habits. Focus on one or two observations rather than a full critique."),
        list([
          "Note which moments felt natural and which felt forced.",
          "Check whether any boundary was tested and how you handled it.",
          "Review any gifts and whether your responses were proportionate.",
          "Update your profile or schedule if the session revealed a mismatch.",
          "Rest before the next session; fatigue erodes boundaries.",
        ]),
        p("Do not read every comment as feedback on your worth. A stream is a performance in a noisy environment; extract the useful signals and ignore the rest."),
        note("If you feel pressured by a viewer between sessions, take a break from streaming and talk to someone you trust. Persistent pressure is a safety issue, not a content problem."),
      ],
    },
  ],
  faqs: [
    { q: "How should I greet viewers when they join my stream?", a: "Greet by name, ask a simple question and state what the room is about. A warm, clear opening sets the tone for the whole session." },
    { q: "Should I read chat comments aloud?", a: "Yes, especially in a busy room. It helps late arrivals follow and makes commenters feel seen without you having to reply to every message." },
    { q: "How do I handle a gift during a live stream?", a: "Acknowledge it warmly by name, continue your topic and avoid making promises. Treat gifts as appreciation, not obligation." },
    { q: "What should I do if a viewer asks for my phone number?", a: "Decline politely and redirect to the topic. Never share personal contact details; a short boundary is enough." },
    { q: "How do I handle harassment in my stream?", a: "Block and report the account, do not argue, and end the stream if it escalates. Save evidence for the report." },
    { q: "Is it okay to ask viewers to send gifts?", a: "Avoid pressuring viewers. A natural thank-you keeps the room comfortable; chasing gifts damages trust and can encourage overspending." },
    { q: "What if a viewer spends too much on gifts?", a: "Kindly suggest they look after their budget and move on. You are not responsible for their spending, but a gentle nudge is appropriate." },
    { q: "Should I stream alone or with a co-host?", a: "Start alone to learn your own rhythm. A co-host adds energy but also coordination; add one only when you are comfortable hosting solo." },
  ],
  related: [
    { href: "/blog/is-chamet-safe/", label: "Is Chamet safe?" },
    { href: "/blog/chamet-host-profile-tips/", label: "Host profile tips" },
    { href: "/blog/chamet-host-first-stream/", label: "First stream checklist" },
  ],
};
