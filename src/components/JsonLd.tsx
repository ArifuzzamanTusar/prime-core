import { siteGraph, type JsonLdNode } from '@/lib/schema';

export function JsonLdScript({ data }: { data: JsonLdNode }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export default function JsonLd() {
  return <JsonLdScript data={siteGraph()} />;
}
