const TITLES = new Set(['Mr.', 'Mrs.', 'Ms.', 'Miss', 'Dr.', 'Prof.']);

// Keep this small + conservative: only show if it’s literally in the dataset.
const SUFFIXES = new Set(['Jr.', 'Sr.', 'II', 'III', 'IV', 'V']);

/**
 * Formats a full name into:
 *   {Last Name} {Suffix}, {First Name} (Title)
 *
 * Rules:
 * - Only include title/suffix if present as tokens in the original string.
 * - Last name can be multi-word (e.g., "Von Doe").
 * - If no title/suffix exists, just do "Last, First".
 */
export function formatDisplayName(fullName: string): string {
  const raw = fullName.trim().replace(/\s+/g, ' ');
  if (!raw) return '';

  let parts = raw.split(' ');

  // Title (prefix)
  let title: string | null = null;
  if (parts.length >= 2 && TITLES.has(parts[0])) {
    title = parts[0];
    parts = parts.slice(1);
  }

  if (parts.length === 1) {
    // Single token name fallback
    return title ? `${parts[0]} (${title})` : parts[0];
  }

  // Suffix (last token)
  let suffix: string | null = null;
  const lastToken = parts[parts.length - 1];
  if (SUFFIXES.has(lastToken)) {
    suffix = lastToken;
    parts = parts.slice(0, -1);
  }

  // First name is first token; last name is the rest (supports multi-word last names)
  const first = parts[0];
  const last = parts.slice(1).join(' ');

  const lastWithSuffix = suffix ? `${last} ${suffix}` : last;
  const titlePart = title ? ` (${title})` : '';

  return `${lastWithSuffix}, ${first}${titlePart}`;
}
