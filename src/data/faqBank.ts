import type { FaqBankItem } from "../types";

/** In production: the questions already on roamfi.net/faq, served by the backend (GET /api/faq). Texts below are from the live /faq page, 2026-11-30. */
export const FAQ_BANK: FaqBankItem[] = [
  {
    id: "europe-one-esim",
    q: "Does RoamFi work across all of Europe on one eSIM?",
    a: "Yes, Flex mode covers all supported European countries on a single eSIM profile, with no reinstalling required when crossing borders within the coverage list. Check the current country list on the plans page before your trip.",
  },
  {
    id: "family-trip",
    q: "Is RoamFi suitable for a family trip with multiple people?",
    a: "Each device needs its own eSIM: a RoamFi eSIM can't be transferred between devices or shared across multiple phones on one profile. For a family with several phones, each device needs its own separate installation.",
  },
  {
    id: "backup-connection",
    q: "Can I use RoamFi as a backup connection if my main SIM is unavailable?",
    a: "Yes. Since the eSIM can be installed ahead of time and activates on arrival, you can keep a RoamFi eSIM as a backup data channel for issues with your local SIM or carrier, without a physical card swap.",
  },
];
