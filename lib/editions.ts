import type { Deployment } from "./guides";

/** The three ways S/4HANA is run. BTP isn't one of them: it stands beside all three. */
export type Edition = Exclude<Deployment, "btp">;

/** `text` is one sentence for the map: who runs it, and what that means for a developer. */
export const EDITIONS: { id: Edition; name: string; long: string; text: string }[] = [
  {
    id: "on-premise",
    name: "On-premise",
    long: "S/4HANA on-premise",
    text: "The company runs the ERP itself. Older and newer tools work side by side, and you may change everything.",
  },
  {
    id: "private-cloud",
    name: "RISE",
    long: "S/4HANA Cloud Private Edition, sold through RISE",
    text: "The same ERP with the same tools. The difference: SAP runs it, in the cloud, for this company alone.",
  },
  {
    id: "public-cloud",
    name: "GROW",
    long: "S/4HANA Cloud Public Edition, sold through GROW",
    text: "One S/4HANA that SAP runs for many companies. The older tools are gone, so your work goes into RAP, key user tools or BTP.",
  },
];

export const DEPLOYMENT_NAME: Record<Deployment, string> = { "on-premise": "On-premise", "private-cloud": "RISE", "public-cloud": "GROW", btp: "BTP" };
