import { downloadUrl, getLatestRelease } from '@/lib/releases';

import { OsDownloadButtons } from './os-download-buttons';

export async function DownloadButtons() {
  const release = await getLatestRelease();

  return (
    <OsDownloadButtons
      version={release.version}
      macUrl={downloadUrl(release, '.dmg')}
      windowsUrl={downloadUrl(release, '-setup.exe')}
    />
  );
}
