'use client';

import { useSyncExternalStore } from 'react';

export type DetectedOs = 'mac' | 'windows' | 'other';

type NavigatorWithHints = Navigator & { userAgentData?: { platform?: string } };

function detectOs(): DetectedOs {
  const nav = navigator as NavigatorWithHints;
  const platform = (nav.userAgentData?.platform || nav.platform || nav.userAgent).toLowerCase();
  if (platform.includes('mac') || platform.includes('iphone') || platform.includes('ipad')) return 'mac';
  if (platform.includes('win')) return 'windows';
  return 'other';
}

function subscribe() {
  return () => {};
}

/** Returns the visitor's OS. The server render returns `other`, so the first paint has no bias. */
export function useDetectedOs(): DetectedOs {
  return useSyncExternalStore(subscribe, detectOs, () => 'other');
}
