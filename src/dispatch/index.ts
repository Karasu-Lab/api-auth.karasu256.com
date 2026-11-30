import type { DispatchableClass } from '../lib/dispatch';
import {
  CreateApiKeyDispatch,
  DeleteApiKeyDispatch,
  GetApiKeyDispatch,
  IssueApiKeyDispatch,
  ListApiKeysDispatch,
  ListPermissionsDispatch,
  UpdateApiKeyPermissionsDispatch,
  VerifyApiKeyDispatch,
} from './api-keys';
import { AuthDispatch } from './auth';
import { ClientRegistrationDispatch } from './client-registration';
import { ResendVerificationEmailDispatch } from './email-verification';
import { GithubAppInstallUrlDispatch, GithubAppTokenDispatch, GithubRepositoriesDispatch, GithubUserDispatch } from './github';
import { McpIconUploadUrlDispatch, McpSessionTokenDispatch } from './mcp';
import { LinkMinecraftDispatch, MinecraftVerifyStatusDispatch } from './minecraft';
import { WellKnownMetadataDispatch } from './well-known';
import {
  CompleteOAuthClientIconDispatch,
  GetOAuthClientInfoDispatch,
  ListOAuthClientInfoDispatch,
  PrepareOAuthClientIconDispatch,
  UpsertOAuthClientInfoDispatch,
} from './oauth-client-info';
import { ListAuthSessionsDispatch, ListSessionDevicesSourceDispatch, RevokeAuthSessionDispatch } from './sessions';
import { SetPasswordDispatch } from './set-password';
import { SignInLookupDispatch } from './sign-in-lookup';
import { ListProvidersDispatch } from './providers';
import {
  AssignTenantTypeDispatch,
  InstallationTokenDispatch,
  InstallationWebhookDispatch,
  LinkPackageDispatch,
  ListUserTenantsDispatch,
  PushWebhookDispatch,
  SetLinkedPackageEnabledDispatch,
  UnlinkPackageDispatch,
  TenantInstallationDispatch,
  TenantOverviewDispatch,
  UninstallBotDispatch,
  UpdateLinkedPackagePointerDispatch,
} from './tenants';
import { CreateTestAccountDispatch, DeleteTestAccountDispatch } from './test-accounts';
import { UnlinkAccountDispatch } from './unlink-account';
import { AndroidAssetLinksDispatch } from './android-asset-links';
import { GetUserProfileDispatch, UpdateUserProfileDispatch } from './user-profile';
import {
  DeleteLinkedProviderDispatch,
  GetFirebaseUidDispatch,
  GetUserImageDispatch,
  ListLinkedProvidersDispatch,
  SetUserImageDispatch,
} from './user-account-data';

export const dispatchables: DispatchableClass[] = [
  SetPasswordDispatch,
  ClientRegistrationDispatch,
  UnlinkAccountDispatch,
  AndroidAssetLinksDispatch,
  AuthDispatch,
  VerifyApiKeyDispatch,
  ListApiKeysDispatch,
  GetApiKeyDispatch,
  UpdateApiKeyPermissionsDispatch,
  CreateApiKeyDispatch,
  DeleteApiKeyDispatch,
  ListPermissionsDispatch,
  ListOAuthClientInfoDispatch,
  GetOAuthClientInfoDispatch,
  CompleteOAuthClientIconDispatch,
  PrepareOAuthClientIconDispatch,
  UpsertOAuthClientInfoDispatch,
  IssueApiKeyDispatch,
  McpSessionTokenDispatch,
  McpIconUploadUrlDispatch,
  ListAuthSessionsDispatch,
  ListSessionDevicesSourceDispatch,
  RevokeAuthSessionDispatch,
  GithubUserDispatch,
  GithubRepositoriesDispatch,
  GithubAppInstallUrlDispatch,
  GithubAppTokenDispatch,
  ListUserTenantsDispatch,
  TenantOverviewDispatch,
  AssignTenantTypeDispatch,
  TenantInstallationDispatch,
  UninstallBotDispatch,
  InstallationTokenDispatch,
  LinkPackageDispatch,
  SetLinkedPackageEnabledDispatch,
  UnlinkPackageDispatch,
  UpdateLinkedPackagePointerDispatch,
  PushWebhookDispatch,
  InstallationWebhookDispatch,
  SignInLookupDispatch,
  ListProvidersDispatch,
  CreateTestAccountDispatch,
  DeleteTestAccountDispatch,
  GetUserProfileDispatch,
  UpdateUserProfileDispatch,
  GetUserImageDispatch,
  SetUserImageDispatch,
  GetFirebaseUidDispatch,
  ListLinkedProvidersDispatch,
  DeleteLinkedProviderDispatch,
  LinkMinecraftDispatch,
  MinecraftVerifyStatusDispatch,
  WellKnownMetadataDispatch,
  ResendVerificationEmailDispatch,
];
