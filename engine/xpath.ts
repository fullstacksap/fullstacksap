/** XPath 3.1 with fontoxpath (MIT), the language of iFlow routers, splitters and filters. */
import { evaluateXPath, evaluateXPathToBoolean } from "fontoxpath";
import { parseXmlDocument, serializeToWellFormedString, type Node } from "slimdom";

export type XPathResult = { items: string[]; error?: string };

const show = (item: unknown): string => {
  if (item && typeof item === "object" && "nodeType" in item) {
    const node = item as Node & { value?: string; data?: string };
    if (node.nodeType === 2) return String(node.value);
    if (node.nodeType === 3) return String(node.data);
    return serializeToWellFormedString(node).replace(/ xmlns(:\w+)?="[^"]*"/g, "").replace(/>\s+</g, "><").trim();
  }
  return String(item);
};

export function xpath(expression: string, xml: string, options: { namespaces?: Record<string, string>; condition?: boolean } = {}): XPathResult {
  if (!expression.trim()) return { items: [], error: "Write an expression, for example: /Orders/Order" };
  try {
    const doc = parseXmlDocument(xml);
    const settings = {
      language: evaluateXPath.XPATH_3_1_LANGUAGE,
      namespaceResolver: (prefix: string) => (prefix === "" ? "" : (options.namespaces?.[prefix] ?? null)),
    };
    if (options.condition) return { items: [String(evaluateXPathToBoolean(expression, doc, null, {}, settings))] };
    const items = evaluateXPath(expression, doc, null, {}, evaluateXPath.ALL_RESULTS_TYPE, settings) as unknown[];
    return { items: items.map(show) };
  } catch (e) {
    const message = String((e as Error).message).split("\n");
    return { items: [], error: (message.find((l) => /^Error:|XP|FO/.test(l)) ?? message[0]).replace(/^Error: /, "") };
  }
}
