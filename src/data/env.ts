/**
 * Resolve CV URL from environment variables with an optional locale-specific override.
 * Precedence: non-empty locale override -> PUBLIC_CV_URL (including empty string to hide) -> fallback.
 */
export function resolveCvUrl(localeOverride: string | undefined, fallback: string): string {
  const scoped = localeOverride?.trim();
  if (scoped) {
    return scoped;
  }

  const shared = import.meta.env.PUBLIC_CV_URL;
  if (shared !== undefined) {
    return shared.trim();
  }

  return fallback;
}
