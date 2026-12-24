import type { SessionApplication, SessionClient, SessionPlatform } from '@karasu-lab/types/shared';

const platforms: ReadonlyArray<readonly [RegExp, SessionPlatform]> = [
  [/Android/, 'android'],
  [/iPhone|iPad/, 'ios'],
  [/Windows/, 'windows'],
  [/Mac OS X/, 'macos'],
  [/Linux/, 'linux'],
];

const applications: ReadonlyArray<readonly [RegExp, SessionApplication]> = [
  [/^KarasuLab\//, 'karasulab'],
  [/Edg\//, 'edge'],
  [/Firefox\//, 'firefox'],
  [/Chrome\//, 'chrome'],
  [/Safari\//, 'safari'],
];

function firstMatch<T>(table: ReadonlyArray<readonly [RegExp, T]>, userAgent: string): T | null {
  return table.find(([pattern]) => pattern.test(userAgent))?.[1] ?? null;
}

export function classifySessionClient(userAgent: string | null): SessionClient {
  if (!userAgent) return { platform: null, application: null };
  return { platform: firstMatch(platforms, userAgent), application: firstMatch(applications, userAgent) };
}
