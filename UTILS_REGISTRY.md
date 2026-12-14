# Utils registry

## src/lib/utils.ts

- `cn(...inputs)` — This function merges class names. Use this for all class merging in components.

## src/lib/source.ts

- `source` — This is the fumadocs loader for `content/docs`. Use this to get docs pages and the page tree.

## src/lib/custom/meta/index.ts

- `constructMetadata(props)` — This function builds page metadata. Use this for every page.

## src/components/global/ascii-field.tsx

- `AsciiField` — This canvas draws the animated `+ - ·` field. Use this for ambient backgrounds.

## src/components/global/diff-heading.tsx

- `DiffHeading`, `Highlight` — These show a struck line and an added line. Use these for section headings on the landing page.

## src/constants/downloads.ts

- `downloadFiles`, `releaseDate`, `legalUpdated`, `legalOwner`, `contactUrl`, `roadmap`, `releaseHighlights`, `knownIssues` — These are the data for the download, changelog and legal pages. Use these instead of repeating the copy.

## src/app/(website)/_components

- `PageShell` — This wraps a page with the site header and footer. Use this for every non-landing page.
- `PageContainer` — This is the 1200px content column. Use this for page sections.
- `ActionLink` — This is the primary or glass button link. Use this for download and changelog actions.
- `DiffRow` — This is a `+`, `−`, `~` or `!` list row. Use this for changelog and policy lists.
- `LegalLayout` — This shows a legal page with a sticky table of contents. Use this for privacy and terms.

## src/hooks/use-detected-os.ts

- `useDetectedOs()` — This hook returns `mac`, `windows` or `other` from the browser. Use this to pick the main download button.
