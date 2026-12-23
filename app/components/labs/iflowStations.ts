/**
 * One night, station by station: the mall's file of repair orders goes through
 * an iFlow into HomeCrew's booking service. Same case as the Integration Suite path.
 * Symptoms are described, not quoted: exact messages vary by release.
 */
import type { Piece } from "./BreakLab";

export const SCENARIO =
  "Every night the mall puts a file with three repair orders on its server. The iFlow picks it up, splits it, and puts each order in a queue. From there every order is sent to HomeCrew's booking service as its own message. If the service refuses an order (400), the flow parks it for a person. Everything else is tried again.";

export const STATIONS: Piece[] = [
  {
    id: "sender",
    name: "Sender channel (SFTP)",
    role: "Logs in to the mall's file server on a timer and picks up the file.",
    outcome: "Nothing starts, and nothing is red",
    symptom:
      "No orders this morning, and no failed message either. The iFlow never got a file, so there's no run to look at.",
    where: "The business notices. The list of messages has no entry for last night.",
    check: [
      "Is the file still on the mall's server? Then it was never picked up.",
      "Monitor → Integrations and APIs → Manage Integration Content → your iFlow: is it started, and does the sender channel show an error?",
      "Connectivity Tests → SSH: does the login still work, and is the server's host key still the one you know?",
      "Manage Security Material: is the user or key for the file server still valid?",
    ],
  },
  {
    id: "mapping",
    name: "Mapping (XSLT)",
    role: "Turns the mall's format into HomeCrew's booking format.",
    outcome: "Completed, with nothing delivered",
    symptom:
      "The run is green, and no booking was made. The mall changed the namespace of its file, so the mapping found no orders and wrote an empty list. The splitter had nothing to split, and the steps after it never ran.",
    where: "Monitoring says Completed. HomeCrew has no new bookings.",
    check: [
      "Compare the first element of last night's file with an older one: is the `xmlns` the same?",
      "Run the mapping on your laptop with last night's file. An empty result without an error means: namespace first.",
      "Set the log level to Trace, ask the mall to send the file again, and look at the message after the mapping.",
      "Afterwards, make zero orders an error, so that next time the run is red.",
    ],
  },
  {
    id: "splitter",
    name: "Splitter",
    role: "Cuts the file into one message for each order.",
    outcome: "One bad package, all three orders refused",
    symptom:
      "All orders arrive at the booking service as one big request. It takes one booking per call, so it answers 400 and nothing is booked, although each order is fine.",
    where: "Monitoring: one parked message with 400, where you'd expect three.",
    check: [
      "Count the messages: one for the whole file means nobody split it.",
      "Trace: does the body before the call hold one `Booking` or three?",
      "Open the splitter: does its XPath point at the single order, `/Bookings/Booking`?",
    ],
  },
  {
    id: "number",
    name: "Order number (Content Modifier)",
    role: "Writes the mall's order number on the message, in the header `SAP_ApplicationID`.",
    outcome: "All delivered, and nobody can find them",
    symptom:
      "Tonight everything works. The trouble starts when the mall calls about order 7002: a search for that number finds nothing, and you open message after message to look inside.",
    where: "The search field Application ID in the message monitor.",
    check: [
      "Monitor Message Processing: search for the order number as Application ID. No result, although it was delivered?",
      "Look at the Content Modifier: does it set the header `SAP_ApplicationID` from the order?",
      "Does it stand after the splitter? Before it, all three orders get the same number.",
    ],
  },
  {
    id: "json",
    name: "XML to JSON",
    role: "Writes the booking in the format that the service reads.",
    outcome: "Two booked, one refused",
    symptom:
      'Orders 7001 and 7003 are booked. Order 7002 is refused with 400. Its remark contains a quotation mark ("pump 2"), and a script that glues JSON together by hand breaks on it.',
    where: "Monitoring: two completed messages and one that was parked.",
    check: [
      "Compare the refused order with a good one. What's special in the text? Quotation marks and line breaks are the usual ones.",
      "Trace the message and paste its body into a JSON checker.",
      "In the script, replace the text glued with `+` by `JsonOutput.toJson(…)`.",
    ],
  },
  {
    id: "login",
    name: "Receiver channel and its login",
    role: "Calls the booking service with a user from the security material.",
    outcome: "Retry, and waiting won't help",
    symptom:
      "All orders are in status Retry with 401. The service is up, but it doesn't know the caller. The queue can't tell the difference, so it keeps trying a password that will never work.",
    where: "Monitoring: three messages in Retry. The error text ends with 401.",
    check: [
      "Read the number at the end of the error. 401 is about who you are, not about the data.",
      "Manage Security Material: was the password changed on the other side, or did it expire?",
      "Correct it and deploy it again. The queue sends the waiting orders by itself.",
    ],
  },
  {
    id: "service",
    name: "Booking service",
    role: "HomeCrew's CAP app. It checks the booking and saves it.",
    outcome: "Retry, and waiting is right",
    symptom:
      "All orders are in status Retry, with 503 or with no answer at all. The service is down for maintenance. Nothing is lost: the orders wait in the queue and go through when it's back.",
    where: "Monitoring: three messages in Retry. The next try is planned.",
    check: [
      "Open the service's address yourself. Does it answer?",
      "Ask whether there's a maintenance window before you change anything.",
      "Monitor Message Queues: how many orders are waiting, and when is the next try?",
      "Don't send the file again. The orders are in the queue, and you'd book them twice.",
    ],
  },
];

/** What you'd notice first when several stations are broken at once. */
const FIRST_NOTICED = ["sender", "mapping", "login", "service", "splitter", "json", "number"];
export const noticed = (off: Set<string>) => FIRST_NOTICED.find((id) => off.has(id));
