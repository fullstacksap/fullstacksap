/**
 * Interactive figures for the Labs section.
 *
 * Add a figure by adding an entry to FIGURES. `lesson` is the page that
 * explains it; leave it out until that page exists and the UI shows
 * "Lesson soon" instead of a link (so nothing points at a 404).
 *
 * Content is a simplified teaching model, written from general SAP
 * knowledge. Review every tcode, status and path against your own
 * landscape before publishing.
 */

export type FigNode = {
  id: string;
  label: string;
  sub?: string;
  x: number; // centre, in a 600 x 260 viewBox
  y: number;
};

export type FigStep = {
  node: string;
  title: string;
  text: string;
  check?: string;
};

export type FigScenario = {
  id: string;
  name: string;
  blurb: string;
  steps: FigStep[];
  /** Nodes this scenario does not use (drawn dimmed). */
  off?: string[];
  /** The run stops at steps[fault.at]. */
  fault?: { at: number; symptom: string; fix: string };
};

export type Figure = {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  blurb: string;
  listTitle: string;
  /** SVG viewBox; crop it to the nodes so there is no dead space. */
  viewBox: string;
  nodes: FigNode[];
  scenarios: FigScenario[];
  lesson?: string;
};

const idocSteps: FigStep[] = [
  {
    node: "s4",
    title: "The purchase order triggers an IDoc",
    text: "Message output on the purchase order creates an ORDERS IDoc (basic type ORDERS05).",
    check: "ME23N output log · WE02 / WE05 IDoc list",
  },
  {
    node: "s4",
    title: "The partner profile picks the port",
    text: "The vendor's outbound parameters decide the message type, the process settings and which port to use.",
    check: "WE20 partner profiles",
  },
  {
    node: "port",
    title: "The port sends it over RFC",
    text: "The port's RFC destination connects to PI/PO. The IDoc moves to status 03, data passed to port.",
    check: "WE21 ports · SM59 RFC destinations · SM58 tRFC queue",
  },
  {
    node: "pipo",
    title: "PI/PO maps and routes it",
    text: "PI/PO receives the IDoc, maps it to the vendor's format and works out the receiver.",
    check: "PI/PO message monitor (SXMB_MONI on dual-stack)",
  },
  {
    node: "vendor",
    title: "The vendor receives it",
    text: "The receiver channel delivers the message. An acknowledgment may come back.",
    check: "Channel monitoring in PI/PO",
  },
];

export const FIGURES: Figure[] = [
  {
    id: "idoc-pipo",
    tab: "IDoc via PI/PO",
    eyebrow: "FIG_002 · Try to break it",
    title: "Send a purchase order to a vendor",
    blurb:
      "Procure-to-pay, technically: an outbound IDoc leaves S/4HANA, goes through PI/PO and reaches the vendor. Run it healthy, then break one part and see what you would look at.",
    listTitle: "Try to break it",
    viewBox: "0 70 600 120",
    nodes: [
      { id: "s4", label: "S/4HANA", sub: "Purchase order", x: 70, y: 130 },
      { id: "port", label: "Port + RFC", sub: "WE21 · SM59", x: 215, y: 130 },
      { id: "pipo", label: "PI/PO", sub: "Map + route", x: 360, y: 130 },
      { id: "vendor", label: "Vendor", sub: "Receiver", x: 515, y: 130 },
    ],
    scenarios: [
      {
        id: "healthy",
        name: "Healthy run",
        blurb: "Create, send, map, deliver.",
        steps: idocSteps,
      },
      {
        id: "no-partner",
        name: "No partner profile",
        blurb: "The IDoc never gets created.",
        steps: idocSteps,
        fault: {
          at: 1,
          symptom:
            "No IDoc appears. The output log on the purchase order shows an error about the missing partner profile.",
          fix: "Create the outbound parameters for the vendor in WE20 (message type ORDERS, receiver port, basic type ORDERS05), then repeat the output.",
        },
      },
      {
        id: "wrong-port",
        name: "Wrong port or RFC destination",
        blurb: "Error passing data to the port.",
        steps: idocSteps,
        fault: {
          at: 2,
          symptom:
            "The IDoc sits at status 02, error passing data to port.",
          fix: "Correct the port in WE21 or the RFC destination in SM59 (run the connection test), then reprocess the IDoc from BD87.",
        },
      },
      {
        id: "pipo-down",
        name: "PI/PO not reachable",
        blurb: "The call waits in the queue.",
        steps: idocSteps,
        fault: {
          at: 2,
          symptom:
            "Nothing arrives. The call waits in the tRFC queue and the system keeps retrying.",
          fix: "Look in SM58 for the stuck call and its error text. Once PI/PO is reachable again, the retry goes through, or you can execute the LUW by hand.",
        },
      },
      {
        id: "mapping",
        name: "Mapping error in PI/PO",
        blurb: "S/4 looks fine, PI/PO does not.",
        steps: idocSteps,
        fault: {
          at: 3,
          symptom:
            "The IDoc shows status 03 in S/4, so it looks sent. The message is in error in the PI/PO monitor.",
          fix: "Open the failed message, read the mapping error, fix the mapping (or the data) and restart the message.",
        },
      },
      {
        id: "vendor-down",
        name: "Vendor endpoint down",
        blurb: "Delivery keeps failing.",
        steps: idocSteps,
        fault: {
          at: 4,
          symptom:
            "The message waits in PI/PO and is retried. The receiver channel shows an error.",
          fix: "Check the receiver channel in channel monitoring, confirm the vendor's endpoint and credentials, then restart the message.",
        },
      },
    ],
  },
  {
    id: "stacks",
    tab: "Dual-stack vs AEX",
    eyebrow: "FIG_003 · Pick a setup",
    title: "Where does the message go?",
    blurb:
      "Same message, different PI/PO architectures. Switch the setup and watch which engine handles it, and what drops away when the ABAP stack does.",
    listTitle: "Pick a setup",
    viewBox: "0 20 600 220",
    nodes: [
      { id: "sender", label: "Sender", sub: "Business system", x: 70, y: 130 },
      { id: "aae", label: "Adapter Engine", sub: "AS Java", x: 270, y: 60 },
      { id: "ie", label: "Integration Engine", sub: "AS ABAP", x: 270, y: 200 },
      { id: "receiver", label: "Receiver", sub: "Business system", x: 515, y: 130 },
    ],
    scenarios: [
      {
        id: "dual",
        name: "Dual-stack",
        blurb: "ABAP and Java stacks together.",
        steps: [
          {
            node: "sender",
            title: "The sender sends a message",
            text: "A business system sends a message to PI/PO through a sender channel.",
            check: "Sender system and its channel",
          },
          {
            node: "aae",
            title: "The Adapter Engine receives it",
            text: "The sender channel runs in the Adapter Engine on the Java stack.",
            check: "Channel monitoring",
          },
          {
            node: "ie",
            title: "The Integration Engine routes and maps it",
            text: "Receiver determination, interface determination and mapping run on the ABAP stack. Integration processes (ccBPM) also run on this side.",
            check: "SXMB_MONI",
          },
          {
            node: "aae",
            title: "The Adapter Engine delivers it",
            text: "The message goes back to the Java stack, where the receiver channel sends it on.",
            check: "Channel monitoring",
          },
          {
            node: "receiver",
            title: "The receiver gets it",
            text: "The receiving system accepts the message.",
          },
        ],
      },
      {
        id: "aex",
        name: "AEX (single-stack Java)",
        blurb: "No ABAP stack at all.",
        off: ["ie"],
        steps: [
          {
            node: "sender",
            title: "The sender sends a message",
            text: "Same start: a business system sends a message through a sender channel.",
            check: "Sender system and its channel",
          },
          {
            node: "aae",
            title: "The Adapter Engine does everything",
            text: "Routing and mapping run here too, using integrated configuration. There is no Integration Engine and no ccBPM.",
            check: "Message monitoring in the Java tools",
          },
          {
            node: "receiver",
            title: "The receiver gets it",
            text: "The receiver channel delivers the message directly.",
          },
        ],
      },
      {
        id: "ico",
        name: "Dual-stack with ICO",
        blurb: "ABAP stack present, bypassed.",
        off: ["ie"],
        steps: [
          {
            node: "sender",
            title: "The sender sends a message",
            text: "Same start as the others.",
            check: "Sender system and its channel",
          },
          {
            node: "aae",
            title: "Integrated configuration skips the ABAP stack",
            text: "On a dual-stack system, an integrated configuration object lets the Adapter Engine do routing and mapping itself, so the Integration Engine is not used for this interface.",
            check: "Message monitoring in the Java tools",
          },
          {
            node: "receiver",
            title: "The receiver gets it",
            text: "The receiver channel delivers the message.",
          },
        ],
      },
    ],
  },
];
