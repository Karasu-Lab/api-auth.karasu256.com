import { parseAndroidApps } from './android-apps';

export function handleAndroidAssetLinks(config: unknown): Response {
  const { data } = parseAndroidApps(config);
  if (!data) {
    return Response.json(
      { error: 'android_asset_links_invalid', reason: 'ANDROID_APPS is missing or has an invalid shape.' },
      { status: 503, headers: { 'cache-control': 'no-store' } },
    );
  }
  const statements = data.package_names.map((packageName) => ({
    relation: ['delegate_permission/common.handle_all_urls', 'delegate_permission/common.get_login_creds'],
    target: { namespace: 'android_app', package_name: packageName, sha256_cert_fingerprints: data.sha256_cert_fingerprints },
  }));
  return Response.json(statements, { headers: { 'cache-control': 'public, max-age=300' } });
}
