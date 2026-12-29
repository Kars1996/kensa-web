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
      icon={<FaApple aria-hidden='true' />}
      subline={`Universal, .dmg, ${version}`}
    >
      Download for macOS
    </KensaButton>
  );
  const windows = (
    <KensaButton
      key='windows'
      variant={os === 'windows' ? 'primary' : 'solid'}
      href={windowsUrl}
      icon={<FaWindows aria-hidden='true' />}
      subline={`x64 installer, .exe, ${version}`}
    >
      Download for Windows
    </KensaButton>
  );

  return <div className='flex flex-wrap gap-3.5'>{os === 'windows' ? [windows, mac] : [mac, windows]}</div>;
}
