import { z } from 'zod';

const androidAppsSchema = z.object({
  package_names: z.array(z.string().min(1)).min(1),
  sha256_cert_fingerprints: z.array(z.string().regex(/^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/)).min(1),
});

export function parseAndroidApps(config: unknown) {
  return androidAppsSchema.safeParse(config);
}

export function getAndroidOrigins(config: unknown): string[] {
  if (config === undefined) return [];
  const { data, error } = parseAndroidApps(config);
  if (error) throw new Error('ANDROID_APPS has an invalid shape');
  return data.sha256_cert_fingerprints.map(
    (fingerprint) => `android:apk-key-hash:${Buffer.from(fingerprint.replaceAll(':', ''), 'hex').toString('base64url')}`,
  );
}
