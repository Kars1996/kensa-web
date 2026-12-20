'use client';

import { FaApple, FaWindows } from 'react-icons/fa';

import { KensaButton } from '@/components/global/kensa-button';
import { useDetectedOs } from '@/hooks/use-detected-os';

type Props = {
  version: string;
  macUrl: string;
  windowsUrl: string;
};

export function OsDownloadButtons({ version, macUrl, windowsUrl }: Props) {
  const os = useDetectedOs();

  const mac = (
    <KensaButton
      key='mac'
      variant={os === 'windows' ? 'solid' : 'primary'}
      href={macUrl}
      icon={<FaApple />}
      subline={`Universal · .dmg · ${version}`}
    >
      {os === 'windows' ? 'macOS' : 'Download for macOS'}
    </KensaButton>
  );
  const windows = (
    <KensaButton
      key='windows'
      variant={os === 'windows' ? 'primary' : 'solid'}
      href={windowsUrl}
      icon={<FaWindows />}
      subline={`x64 installer · .exe · ${version}`}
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
