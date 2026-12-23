/**
 * Verified, platform-specific facts used across the site.
 * Update values only after re-checking the official source and the applicable account flow.
 */
export type PlatformFact = {
  value: string;
  officialSource: string;
  sourceReviewed: string;
  editorChecked: string;
  appliesTo: string;
  confidence: "verified" | "varies" | "unverified";
  exceptions: string;
};

export const BEANS_PER_USD = 10000;
export const HOST_WITHDRAWAL_MINIMUM_USD = 10;

export const PLATFORM_FACTS = {
  beansPerUsd: {
    value: "10,000 Beans = US$1",
    officialSource: "https://www.chamet.com/host-earnings",
    sourceReviewed: "2026-12-23",
    editorChecked: "2026-12-23",
    appliesTo: "Official published host earnings rule",
    confidence: "verified",
    exceptions: "The final rupee credit depends on wallet or bank fees and the applicable exchange rate.",
  },
  hostWithdrawalMinimumUsd: {
    value: "US$10 withdrawable balance",
    officialSource: "https://www.chamet.com/host-earnings",
    sourceReviewed: "2026-12-23",
    editorChecked: "2026-12-23",
    appliesTo: "Eligible host balance shown in Chamet",
    confidence: "varies",
    exceptions: "Eligibility, account state and in-app conditions can vary; follow the current account screen.",
  },
  partyRoomLevel: {
    value: "Party Room creation becomes available at Level 6",
    officialSource: "https://www.chamet.com/host-earnings",
    sourceReviewed: "2026-12-23",
    editorChecked: "2026-12-23",
    appliesTo: "Officially published host feature guidance",
    confidence: "varies",
    exceptions: "Feature availability can vary for an account or region.",
  },
  levelOneFeatures: {
    value: "Level 1 hosts can open a Live Room and receive eligible gifts",
    officialSource: "https://www.chamet.com/host-earnings",
    sourceReviewed: "2026-12-23",
    editorChecked: "2026-12-23",
    appliesTo: "Officially published host feature guidance",
    confidence: "varies",
    exceptions: "1v1 availability and account eligibility can vary.",
  },
} satisfies Record<string, PlatformFact>;
