type IdentityPattern = { email: string; name: string; image: string | null };

// findIdentityForEmail prefers an exact address before testing regex patterns.
export function findIdentityForEmail<T extends IdentityPattern>(email: string, identities: T[]): T | null {
  const normalizedEmail = email.trim().toLowerCase();
  const exactMatch = identities.find((identity) => !isRegexPattern(identity.email) && identity.email.toLowerCase() === normalizedEmail);
  if (exactMatch) return exactMatch;

  const separator = normalizedEmail.lastIndexOf("@");
  if (separator < 1) return null;
  const localPart = normalizedEmail.slice(0, separator);
  const domain = normalizedEmail.slice(separator + 1);

  for (const identity of identities) {
    const patternSeparator = identity.email.lastIndexOf("@");
    if (patternSeparator < 1) continue;
    const patternLocalPart = identity.email.slice(0, patternSeparator);
    const patternDomain = identity.email.slice(patternSeparator + 1).toLowerCase();
    if (!isRegexPattern(identity.email) || patternDomain !== domain) continue;

    try {
      if (new RegExp(`^(?:${patternLocalPart.slice(1, -1)})$`, "i").test(localPart)) return identity;
    } catch {
      // Invalid patterns are ignored to keep one bad row from breaking mail display.
    }
  }

  return null;
}

// isRegexPattern identifies the bracketed local-part regex notation.
function isRegexPattern(value: string): boolean {
  const separator = value.lastIndexOf("@");
  const localPart = value.slice(0, separator);
  return separator > 0 && localPart.startsWith("[") && localPart.endsWith("]");
}
