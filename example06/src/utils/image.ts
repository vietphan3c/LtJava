const BASE = "http://localhost:8080/api/public/products/images";

export function buildImageUrl(value?: string | null): string {
  if (!value) return "";
  const trimmed = String(value).trim();

  // If it's already an absolute URL, return as-is
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  // If it already contains the public images path, ensure it is absolute
  if (trimmed.includes("/api/public/products/images")) {
    if (trimmed.startsWith("/")) return `http://localhost:8080${trimmed}`;
    return `http://localhost:8080/${trimmed}`;
  }

  // Default: assume backend serves product images under public images path
  const cleaned = trimmed.replace(/^\/+/, "");
  return `${BASE}/${encodeURIComponent(cleaned)}`;
}

export default buildImageUrl;
