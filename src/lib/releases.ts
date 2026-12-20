import { downloadFormats, website } from '@/constants';

type GitHubAsset = {
  name: string;
  size: number;
  digest: string | null;
  browser_download_url: string;
};

type GitHubRelease = {
  tag_name: string;
  html_url: string;
  published_at: string;
  body: string | null;
  draft: boolean;
  assets: GitHubAsset[];
};

export type DownloadSuffix = (typeof downloadFormats)[number]['suffix'];

export type ReleaseFile = {
  name: string;
  target: string;
  suffix: DownloadSuffix;
  url: string;
  size: string;
  sha256: string | null;
};

export type Release = {
  version: string;
  url: string;
  publishedOn: string;
  notes: string;
  files: ReleaseFile[];
};

const REVALIDATE_SECONDS = 600;

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC'
});

function formatSize(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function toReleaseFiles(assets: GitHubAsset[]) {
  return downloadFormats.flatMap((format) => {
    const asset = assets.find((item) => item.name.endsWith(format.suffix));
    if (!asset) return [];
    return [
      {
        name: asset.name,
        target: format.target,
        suffix: format.suffix,
        url: asset.browser_download_url,
        size: formatSize(asset.size),
        sha256: asset.digest?.replace(/^sha256:/, '') ?? null
      }
    ];
  });
}

/**
 * Gets the published Kensa releases from GitHub, newest first.
 * @returns The releases with their notes and installers.
 */
export async function getReleases(): Promise<Release[]> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com/repos/${website.repo}/releases?per_page=100`, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    next: { revalidate: REVALIDATE_SECONDS }
  });
  if (!response.ok) throw new Error(`GitHub releases returned ${response.status}`);

  const releases: GitHubRelease[] = await response.json();
  return releases
    .filter((release) => !release.draft)
    .map((release) => ({
      version: release.tag_name.replace(/^v/, ''),
      url: release.html_url,
      publishedOn: dateFormat.format(new Date(release.published_at)),
      notes: release.body ?? '',
      files: toReleaseFiles(release.assets)
    }));
}

/**
 * Gets the newest published Kensa release.
 * @returns The newest release.
 */
export async function getLatestRelease() {
  const [latest] = await getReleases();
  if (!latest) throw new Error('Kensa has no published release on GitHub');
  return latest;
}

/**
 * Gets the download link for one installer of a release.
 * @param release The release that holds the installer.
 * @param suffix The end of the installer file name.
 * @returns The installer link, or the release page when the build is missing.
 */
export function downloadUrl(release: Release, suffix: DownloadSuffix) {
  return release.files.find((file) => file.suffix === suffix)?.url ?? release.url;
}

export function isPreview(version: string) {
  return Number(version.split('.')[0]) < 1;
}
