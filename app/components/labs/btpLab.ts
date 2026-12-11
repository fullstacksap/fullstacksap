/**
 * One request, piece by piece: a Fiori app on SAP BTP showing sales orders
 * read from S/4HANA on-premise. Each piece can be switched off to see what breaks.
 * Symptoms are described, not quoted: exact messages vary by release.
 */
export type Piece = {
  id: string;
  name: string;
  role: string;
  /** What the learner sees when this piece is the first one broken. */
  symptom: string;
  /** Where the symptom shows up. */
  where: string;
  /** What you'd check on a real system, in order. */
  check: string[];
};

export const SCENARIO =
  "A user opens a Fiori app on SAP BTP. It calls a CAP service, which reads open sales orders from S/4HANA in the company's own data centre.";

export const PIECES: Piece[] = [
  {
    id: "entitlement",
    name: "Global account entitlements",
    role: "The contract says which services and how much of them the subaccount may use.",
    symptom: "Deployment stops before the app starts: the service instances the app needs can't be created, because the plan isn't available to this subaccount.",
    where: "Deploy log (`cf deploy` or the MTA deploy in SAP Business Application Studio).",
    check: [
      "Cockpit → Subaccount → Entitlements: is the service plan listed, with quota left?",
      "If not, a global account admin assigns it from the global account's Entitlements.",
    ],
  },
  {
    id: "space",
    name: "Cloud Foundry space and your space role",
    role: "The space is where the app runs. You need the Space Developer role to deploy into it.",
    symptom: "You can log in with `cf login`, but deploying fails with a not-authorised error for the space.",
    where: "Terminal, during `cf deploy`.",
    check: [
      "Cockpit → Subaccount → Cloud Foundry → Spaces → your space → Members.",
      "Run `cf space-users <org> <space>` and look for your user under Space Developer.",
    ],
  },
  {
    id: "app",
    name: "The CAP app is running",
    role: "Your code: the service the Fiori app calls.",
    symptom: "The Fiori app loads, but every data request fails: the router has no running app instance to send it to.",
    where: "Browser network tab: the service URL returns an error from the Cloud Foundry router.",
    check: [
      "`cf apps`: is the app started, with instances running?",
      "`cf logs <app> --recent`: did it crash on start, for example on a missing service binding?",
    ],
  },
  {
    id: "roles",
    name: "Role collection assigned to the user",
    role: "XSUAA checks the user's roles before CAP runs the request.",
    symptom: "The app opens, but the data request returns 403 Forbidden for this user, while it works for a colleague.",
    where: "Browser network tab: HTTP 403 on the service call.",
    check: [
      "Cockpit → Subaccount → Security → Users → the user: which role collections do they have?",
      "Compare with the roles the service requires (`@requires` in the CAP model).",
    ],
  },
  {
    id: "destination",
    name: "Destination to S/4HANA",
    role: "Tells BTP where the backend is and how to log on. CAP looks it up by name.",
    symptom: "The service call fails with a server error. The app log says the destination can't be found or can't be read.",
    where: "`cf logs <app> --recent` and the browser network tab (HTTP 500).",
    check: [
      "Cockpit → Subaccount → Connectivity → Destinations: does it exist, with exactly the name in `cds.requires.<service>.credentials.destination`?",
      "Proxy type On-Premise, URL is the Cloud Connector virtual host, authentication set. Use Check Connection.",
    ],
  },
  {
    id: "connector",
    name: "Cloud Connector",
    role: "Software in the company network. It opens a secure tunnel to the subaccount and maps a virtual host to the real S/4HANA host.",
    symptom: "The destination exists, but calls through it fail: there is no connected Cloud Connector for the subaccount, or the path isn't exposed.",
    where: "App log and Check Connection in the destination screen.",
    check: [
      "Cockpit → Subaccount → Connectivity → Cloud Connectors: is one connected?",
      "Cloud Connector admin UI (default port 8443): is the subaccount connected, and does the system mapping expose the OData path?",
    ],
  },
  {
    id: "odata",
    name: "OData service active in S/4HANA",
    role: "The backend service CAP calls, for example the sales order API.",
    symptom: "The request reaches S/4HANA, which rejects it: the service isn't activated or the technical user lacks authorisation.",
    where: "S/4HANA Gateway error log, and the HTTP status passed back to the app.",
    check: [
      "<Tcode>/IWFND/MAINT_SERVICE</Tcode>: is the service active?",
      "<Tcode>/IWFND/ERROR_LOG</Tcode> for the failed call, and <Tcode>SU53</Tcode> for the technical user's missing authorisation.",
    ],
  },
];
