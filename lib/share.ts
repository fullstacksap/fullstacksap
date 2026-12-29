/** Puts a text into a URL hash and back: deflate, then base64url. No server involved. */
const collect = async (stream: ReadableStream) => new Uint8Array(await new Response(stream).arrayBuffer());

export async function pack(text: string): Promise<string> {
  const bytes = await collect(new Blob([text]).stream().pipeThrough(new CompressionStream("deflate-raw")));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function unpack(packed: string): Promise<string> {
  const bytes = Uint8Array.from(atob(packed.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  return new TextDecoder().decode(await collect(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"))));
}
