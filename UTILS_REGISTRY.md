# Utils registry

## src/lib/utils.ts

- `cn(...inputs)` — This function merges class names. Use this for all class merging in components.

## src/lib/source.ts

- `source` — This is the fumadocs loader for `content/docs`. Use this to get docs pages and the page tree.

## src/lib/custom/meta/index.ts

- `constructMetadata(props)` — This function builds page metadata. Use this for every page.

## src/app/globals.css

- `cut`, `plate` — These classes make a surface that goes into the metal or stands on top of it. Use these for panels and cards.
- `metal`, `metal-dark` — These classes make the light and dark button surfaces. Use `KensaButton` for links.
- `metal-text`, `engraved` — These classes make raised and cut text. Use these for large headings.

## src/components/global/engraved-field.tsx

- `EngravedField` — This canvas draws the moving field of cut `+` and `−` marks. Use this for ambient backgrounds.

## src/components/global/kensa-button.tsx

- `KensaButton` — This is the light or dark metal button link. Use this for all button links.

## src/components/global/diff-heading.tsx

- `DiffHeading` — This shows a removed line and an added line. Use this for section headings on the landing page.

## src/constants/downloads.ts

- `downloadFormats`, `legalUpdated`, `legalOwner`, `contactUrl`, `roadmap` — These are the data for the download, changelog and legal pages. Use these instead of repeating the copy.

## src/lib/releases.ts

- `getReleases()`, `getLatestRelease()` — These get the Kensa releases from GitHub, newest first. Use these for every version, date, file and release note on the site.
- `downloadUrl(release, suffix)` — This function gets the link to one installer of a release. Use this for download buttons.
- `isPreview(version)` — This function tells if a version is below 1.0. Use this to show the preview label.

## src/app/(website)/_components

- `PageShell` — This wraps a page with the site header and footer. Use this for every non-landing page.
- `PageContainer` — This is the 1200px content column. Use this for page sections.
- `DiffRow` — This is a `+`, `−`, `~` or `!` list row. Use this for changelog and policy lists.
- `LegalLayout` — This shows a legal page with a sticky table of contents. Use this for privacy and terms.

## src/hooks/use-detected-os.ts

- `useDetectedOs()` — This hook returns `mac`, `windows` or `other` from the browser. Use this to pick the main download button.

## src/lib/roadmap.ts

- `getRoadmap()` — This function reads the bullets under "## Next" in ROADMAP.md of the Kensa repository, cached for a day. Use this for the planned work on the changelog page.
- `parseRoadmap(markdown)` — This function lists the bullets under "## Next" in a Markdown text. Use this to read a roadmap file.
