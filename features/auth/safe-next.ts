/** A same-origin path. Rejects absolute, protocol-relative, and encoded bypasses. */
export function safeLocalPath(value: string | null | undefined): string | null {
  if (!value) return null;
  let path = value;
  try {
    path = decodeURIComponent(value);
  } catch {
    return null;
  }
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return null;
  if (path.includes("\\") || path.includes("://") || path.includes("\0")) return null;
  return path;
}
