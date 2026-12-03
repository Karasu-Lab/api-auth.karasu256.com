import { describe, expect, it } from 'vitest';
import { getAndroidOrigins } from '../src/lib/android-apps';
import { handleAndroidAssetLinks } from '../src/lib/android-asset-links';

const fingerprint = '00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF';
const apps = { package_names: ['com.example.app', 'com.example.app.other'], sha256_cert_fingerprints: [fingerprint] };

describe('Android Digital Asset Links', () => {
  it('builds the statements and the origins from the same apps', async () => {
    const response = handleAndroidAssetLinks(apps);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(
      apps.package_names.map((packageName) => ({
        relation: ['delegate_permission/common.handle_all_urls', 'delegate_permission/common.get_login_creds'],
        target: { namespace: 'android_app', package_name: packageName, sha256_cert_fingerprints: [fingerprint] },
      })),
    );
    expect(getAndroidOrigins(apps)).toEqual(['android:apk-key-hash:ABEiM0RVZneImaq7zN3u_wARIjNEVWZ3iJmqu8zd7v8']);
  });

  it('returns a diagnostic when the apps are missing or invalid', async () => {
    for (const config of [undefined, {}, { package_names: ['com.example.app'] }]) {
      const response = handleAndroidAssetLinks(config);

      expect(response.status).toBe(503);
      expect(await response.json()).toMatchObject({ error: 'android_asset_links_invalid' });
    }
  });
});
