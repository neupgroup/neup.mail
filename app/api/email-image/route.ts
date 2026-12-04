import { isIP } from "node:net";
import { lookup } from "node:dns/promises";

const maxImageBytes = 8 * 1024 * 1024;
const allowedImageTypes = new Set(["image/avif", "image/gif", "image/jpeg", "image/png", "image/webp"]);

// GET proxies a validated public HTTPS image for private email display.
export async function GET(request: Request) {
  const source = new URL(request.url).searchParams.get("url");
  if (!source) return new Response("Missing image URL", { status: 400 });

  let imageUrl: URL;
  try {
    imageUrl = new URL(source);
  } catch {
    return new Response("Invalid image URL", { status: 400 });
  }

  for (let redirectCount = 0; redirectCount <= 3; redirectCount += 1) {
    if (!(await isPublicHttpsUrl(imageUrl))) return new Response("Image URL is not allowed", { status: 400 });

    let response: Response;
    try {
      response = await fetch(imageUrl, {
        redirect: "manual",
        signal: AbortSignal.timeout(8000),
        headers: { Accept: "image/avif,image/webp,image/png,image/jpeg,image/gif" },
      });
    } catch {
      return new Response("Image could not be fetched", { status: 502 });
    }

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get("location");
      if (!location || redirectCount === 3) return new Response("Invalid image redirect", { status: 502 });
      try {
        imageUrl = new URL(location, imageUrl);
      } catch {
        return new Response("Invalid image redirect", { status: 502 });
      }
      continue;
    }

    if (!response.ok) return new Response("Image could not be fetched", { status: 502 });
    const contentType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ?? "";
    if (!allowedImageTypes.has(contentType)) return new Response("Unsupported image type", { status: 415 });
    const contentLength = Number(response.headers.get("content-length") ?? 0);
    if (contentLength > maxImageBytes) return new Response("Image is too large", { status: 413 });

    const bytes = await response.arrayBuffer();
    if (bytes.byteLength > maxImageBytes) return new Response("Image is too large", { status: 413 });
    return new Response(bytes, {
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(bytes.byteLength),
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; sandbox",
      },
    });
  }

  return new Response("Too many redirects", { status: 502 });
}

// isPublicHttpsUrl rejects non-HTTPS, local, and private network destinations.
async function isPublicHttpsUrl(url: URL): Promise<boolean> {
  if (url.protocol !== "https:" || url.username || url.password || !url.hostname) return false;
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local")) return false;

  const literalVersion = isIP(hostname);
  if (literalVersion) return isPublicIp(hostname);

  try {
    const addresses = await lookup(hostname, { all: true, verbatim: true });
    return addresses.length > 0 && addresses.every(({ address }) => isPublicIp(address));
  } catch {
    return false;
  }
}

// isPublicIp rejects private, loopback, link-local, and reserved address ranges.
function isPublicIp(address: string): boolean {
  if (isIP(address) === 4) {
    const octets = address.split(".").map(Number);
    const [first, second] = octets;
    return !(first === 0 || first === 10 || first === 127 || first >= 224
      || (first === 100 && second >= 64 && second <= 127)
      || (first === 169 && second === 254)
      || (first === 172 && second >= 16 && second <= 31)
      || (first === 192 && (second === 0 || second === 168))
      || (first === 198 && (second === 18 || second === 19 || second === 51))
      || (first === 203 && second === 0));
  }

  const normalized = address.toLowerCase();
  return /^[23][\da-f]{0,3}:/i.test(normalized);
}
