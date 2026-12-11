/**
 * Structured data for search engines. Pass one schema.org object or a list;
 * a list is wrapped in an @graph. `<` is escaped so content can't close the tag.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const doc = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(doc).replace(/</g, "\\u003c") }}
    />
  );
}
