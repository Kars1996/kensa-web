import { roadmap as fallback, website } from '@/constants';

const REVALIDATE_SECONDS = 86400;

/**
 * Gets the bullets under "## Next" in ROADMAP.md of the Kensa repository.
 * @param markdown The text of ROADMAP.md.
 * @returns The items in order, or an empty list when the section has none.
 */
export function parseRoadmap(markdown: string) {
  const section = markdown.match(/^##[ \t]+Next[ \t]*\r?\n([\s\S]*?)(?=^##[ \t]|(?![\s\S]))/im);
  if (!section) return [];
  return section[1]
    .split(/\r?\n/)
    .map((line) => line.match(/^[-*][ \t]+(.+)$/)?.[1].trim())
    .filter((item): item is string => Boolean(item));
}

/**
 * Gets the planned work shown on the changelog page. The result is cached for a day.
 * @returns The items from the repository, or the built-in list when the file cannot be read.
 */
export async function getRoadmap(): Promise<readonly string[]> {
  try {
    const response = await fetch(`https://raw.githubusercontent.com/${website.repo}/main/ROADMAP.md`, {
      next: { revalidate: REVALIDATE_SECONDS }
    });
    if (!response.ok) return fallback;
    const items = parseRoadmap(await response.text());
    return items.length > 0 ? items : fallback;
  } catch {
    return fallback;
  }
}
