import type { Deployment } from "./guides";

/** The three ways S/4HANA is run. BTP isn't one of them: it stands beside all three. */
export type Edition = Exclude<Deployment, "btp">;

/** `text` is one sentence for the map: who runs it, and what that means for a developer. */
export const EDITIONS: { id: Edition; name: string; long: string; text: string }[] = [
  {
    id: "on-premise",
    name: "On-premise",
    long: "S/4HANA on-premise",
    text: "The classic SAP, on the company's own servers. You may change everything, and every upgrade is your own project.",
  },
  {
    id: "private-cloud",
    name: "RISE",
    long: "S/4HANA Cloud Private Edition, sold through RISE",
    text: "S/4HANA in the cloud, for one company. The old code can come along, and new things go into RAP or out to BTP.",
  },
  {
    id: "public-cloud",
    name: "GROW",
    long: "S/4HANA Cloud Public Edition, sold through GROW",
    text: "S/4HANA in the cloud, shared by many companies. No old code: you add small changes in the browser, and the rest in RAP or on BTP.",
  },
];

export const DEPLOYMENT_NAME: Record<Deployment, string> = { "on-premise": "On-premise", "private-cloud": "RISE", "public-cloud": "GROW", btp: "BTP" };
