import type { Deployment } from "./guides";

/** The three ways S/4HANA is run. BTP isn't one of them: it stands beside all three. */
export type Edition = Exclude<Deployment, "btp">;

/** `text` is one sentence for the map: who runs it, and what that means for a developer. */
export const EDITIONS: { id: Edition; name: string; long: string; text: string }[] = [
  {
    id: "on-premise",
    name: "On-premise",
    long: "S/4HANA on-premise",
    text: "The company runs it and may change everything. Every upgrade is its own project.",
  },
  {
    id: "private-cloud",
    name: "RISE",
    long: "S/4HANA Cloud Private Edition, sold through RISE",
    text: "SAP runs it, for one company. Classic ABAP still works, and old ECC systems can move here.",
  },
  {
    id: "public-cloud",
    name: "GROW",
    long: "S/4HANA Cloud Public Edition, sold through GROW",
    text: "SAP runs one version for everybody and upgrades it twice a year. Always a new start, released APIs only.",
  },
];

export const DEPLOYMENT_NAME: Record<Deployment, string> = { "on-premise": "On-premise", "private-cloud": "RISE", "public-cloud": "GROW", btp: "BTP" };
