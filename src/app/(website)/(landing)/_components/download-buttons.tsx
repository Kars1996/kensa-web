'use client';

import { FaApple, FaWindows } from 'react-icons/fa';

import { KensaButton } from '@/components/global/kensa-button';
import { website } from '@/constants';
import { useDetectedOs } from '@/hooks/use-detected-os';

export function DownloadButtons() {
  const os = useDetectedOs();

  const mac = (
    <KensaButton
      key='mac'
      variant={os === 'windows' ? 'solid' : 'primary'}
      href={website.releasesUrl}
      icon={<FaApple />}
      subline={`Universal · .dmg · ${website.version}`}
    >
      {os === 'windows' ? 'macOS' : 'Download for macOS'}
    </KensaButton>
  );
  const windows = (
    <KensaButton
      key='windows'
      variant={os === 'windows' ? 'primary' : 'solid'}
      href={website.releasesUrl}
      icon={<FaWindows />}
      subline='x64 installer · .exe'
    >
      {os === 'windows' ? 'Download for Windows' : 'Windows'}
    </KensaButton>
  );

  return (
    <div className='flex flex-wrap gap-3 @max-[640px]:flex-col @max-[640px]:items-stretch @max-[640px]:*:justify-center'>
      {os === 'windows' ? [windows, mac] : [mac, windows]}
    </div>
  );
}
