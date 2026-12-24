# Changelog

## [1.5.2](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.5.1...v1.5.2) (2026-12-24)


### Bug Fixes

* report the client of each session from the server ([1ccd0d5](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1ccd0d509d261f60fae5f809953ae98459abf94a))

## [1.5.1](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.5.0...v1.5.1) (2026-12-24)


### Bug Fixes

* report hasPassword only for credential accounts with a password ([49a2b02](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/49a2b0205d0de9466a6dd9b565b9db3ec1dc455a))

## [1.5.0](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.4.0...v1.5.0) (2026-12-11)


### Features

* skip the email verification in the local environment ([79429af](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/79429af0b7cd3942973cf8cc88e72546b65de1c2))


### Bug Fixes

* derive the Microsoft link settings from the social providers ([f4d59e5](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f4d59e5be7b84cf7ee4fef688ef42a4d1e19e2c6))

## [1.4.0](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.3.0...v1.4.0) (2026-12-03)


### Features

* make api-auth the source of truth for passkeys ([b73139c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b73139c4c92451d926751f5e7992820549ba8b54))


### Bug Fixes

* invalidate the cached OAuth client when its auth method changes ([1f0daa0](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1f0daa09becfada2c5ebe44c5ed3d6979d0e991a))

## [1.3.0](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.2.0...v1.3.0) (2026-12-03)


### Features

* link karasu256.com resources to OAuth clients automatically ([ca16fb2](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ca16fb2d6d0f11fb09ff942d0b11b1f7fc2edb6a))

## [1.2.0](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.1.1...v1.2.0) (2026-11-30)


### Features

* add internal endpoints for user image, Firebase uid and linked providers ([b808a27](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b808a2798efedebb513403cf608bab0e9a810106))


### Bug Fixes

* resolve the worker environment per request ([a2549ce](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/a2549ce32daf01016c752a46d088842b2aa6dadc))

## [1.1.1](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.1.0...v1.1.1) (2026-11-30)


### Bug Fixes

* point the production Hyperdrive binding at the migrated database ([d8d21cb](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d8d21cba797a28c1ba8e4d26baee2e2c55d684ce))

## [1.1.0](https://github.com/Karasu-Lab/api-auth.karasu256.com/compare/v1.0.0...v1.1.0) (2026-11-29)


### Features

* add an endpoint that reports whether a Minecraft UUID is linked ([8f42539](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8f42539bbc1d4619a998959659af3b82cfc2b65e))
* add an endpoint to resend the verification email ([3dbaa9f](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/3dbaa9f2922d5250e589e6597ba4c676fd9d5701))
* add an internal endpoint that re-registers the GitHub App webhook ([8ab85e9](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8ab85e969ea0ce711e59400ee4a6cb95c86fe2d5))
* add an internal endpoint that unlinks a package from a tenant ([9622250](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/9622250aa8fd06439129b235743b4219154afe84))
* add state-bound one-time tokens for app sign-in ([9ceaa4b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/9ceaa4ba0d530dd71312a2745455c218ad5747ba))
* add summary and detail endpoints for authorized apps ([c433531](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c433531e4a1d7f629880f9d03c20223d341b30f0))
* add temporary signup cancellation, link blocking, and post-completion email verification ([b4afd44](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b4afd44f6f55c4916f49be402ce6c080f8d9fa06))
* add tenants, the GitHub App bot and tenant signing keys ([4b0b39d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4b0b39d9ad237945e975f75e4f4a0d9b1afe994b))
* add the account linkable state and stream it independently ([62ad8ca](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/62ad8ca712f21dc36114c3d04c3f9c78cda2aa75))
* add the device code table migration ([ca6d28c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ca6d28c07020fae6600dc95406b7ff0e5156fdb5))
* add the internal endpoints the MCP server delegates to ([dae7468](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/dae74680b78a559d71edaebbf2651a10a9f20727))
* add the oauth_client_info endpoints and migration ([1262519](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/126251902ef84759900a02cf5b33f378580fc2a0))
* add the push webhook dispatch for tenant packages ([90225cc](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/90225cca2b14c4d951fd4dc64591856c18af68f2))
* add the team member count and membership key migration ([74a66f6](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/74a66f6d2f66115ba41e09439e4a76a29ae9c4f5))
* add X and Discord as social sign-in providers ([e918bee](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/e918bee6d44205317a656d683665bb1f2e0d82c3))
* answer account unlinking early and finish it in the background ([829865d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/829865deb9625cbdd8e49681c05761c28002bbcd))
* apply installation webhook events to tenant installations ([8a93597](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8a935971443f68679860a56329d0b44f3f493d28))
* build the session source from the login provider and guard unlinking the last login method ([bd2df1e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/bd2df1e67aa50a4c8b7bded50ebd4638ece1d1a6))
* cache the session JWT and the cookie session lookup in Redis ([54f8c34](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/54f8c343f96d49b3af769f9dc6bc47cf13808a76))
* configure Firebase from a single service account key secret ([f077a24](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f077a24c4015db94496c47f31a0c507b35d36457))
* connect better-auth to the database through Hyperdrive ([9618615](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/96186153bbde82cd26875f3cda6cce52f085b9ef))
* create the Firebase account with Admin when the user has no email ([310521c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/310521cfb6304bb13a2aaaa4c2f7593975774479))
* decide Redis usage in one place and prefer the database without it ([54ff27b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/54ff27b82b394165de0a46688a2e21b68fb21bf4))
* delete a tenant linked package ([578ee84](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/578ee84f26dc952870431a10afab2e9ef505f248))
* drop the signing key authorizations table ([addf032](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/addf0329dd3a02b57e6fb7fface6e9d1f1bd7de4))
* enable device authorization for device sign-in ([2277ada](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2277ada6cccc4ba4e685a6aac02ac428e83220b2))
* enable the better-auth session cookie cache ([d6bcbd2](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d6bcbd2ae31471f93ee3d2da572ec299a5496e02))
* enable the dev-api-auth custom domain for Previews ([ca3a42e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ca3a42e2a4598be9f83f227d6edeb6ca3d5b8793))
* expose the GitHub App installation page url to internal callers ([9f55b1b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/9f55b1b48c53204c187ebb43e257198d93054522))
* fall back to the database when Redis is unavailable ([5bc325b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5bc325b524d67ebc4b2a02490c2b30e25e8dbef8))
* gate Minecraft profile resolution behind the useMinecraftAuth flag ([ef38907](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ef38907c9dee9c2f52715e0144836c39cbed83af))
* generate the preview Better Auth URL in Actions and trust all karasu256.com origins ([febbca9](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/febbca9dee348daed700674c96996d7b13bb8461))
* give every Redis cache entry a TTL ([68ee0f0](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/68ee0f01bd491d52db254e24d6923457943a8789))
* issue MCP session JWTs from access token claims ([b92d3fb](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b92d3fb11e53e7c6c72da05677a282efb794856a))
* issue presigned uploads for OAuth client icons ([d09f0f8](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d09f0f8402cdf12d797e535d62f8558e49246d90))
* issue the GitHub App JWT instead of executing the webhook registration ([29f2393](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/29f23935713887bea48ae87d0900ecac6c77c020))
* issue Xbox link URLs for the Android app and return to it after linking ([65d02ef](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/65d02ef7e67891c75558e2b8c0c0b57cca4b4992))
* keep only minimal, non-secret data in Redis ([7c6c11f](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/7c6c11f7fdbbbb9df671c9d42654d91ccd37843b))
* keep the session expiry in Redis and treat expired sessions as signed out ([ad16b1b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ad16b1b6324dc7962e81998ade680a7bdb7f8e26))
* link Minecraft accounts from mc-auth ([5af6a5d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5af6a5d592d12cdfa9366706a779d5de1f2ac562))
* list every available provider ID from api-auth ([a441be0](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/a441be0fd2bee42318c0f106be16576dd053d5c4))
* list the configured social providers and use X OAuth 2.0 ([6baff10](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/6baff10a86f4b7c1669eee44700c0a659a94a3f5))
* move the Firebase and Neon Auth syncs onto a batch works pipeline ([95119a0](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/95119a0bceb625afa3571dfd2325a1ecfbbc3805))
* move the non-auth API under /api/v1 with legacy rewrites ([fdb739b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/fdb739ba3dfc7d01206902fefb788c0223410030))
* move the npm repository configuration to the admin D1 database ([9e0b96e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/9e0b96e8ac3d585af7f563c807bf4b046823b5ae))
* name the session cookies after APP_ENV to separate production and preview sessions ([fdbbb0e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/fdbbb0e32cd0dbf876a77e9f2fd5cc2908bc2887))
* point provider and default avatars at their CDN locations ([1a7ba26](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1a7ba26d166c68d1ab5ec6c502ff0793589318a2))
* point the MCP resource at mcp.karasu256.com ([d7a1f04](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d7a1f046c830967b51acae05942f281254d0f48d))
* read allowed origins from variables and migrate through Hyperdrive ([19a35aa](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/19a35aa916ad7e6f0120c5d46ea830cdee9b0ff3))
* record session sources and expose session lists ([35f285b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/35f285b15cd4d22f3b82c002a6411d02d424e0bb))
* register OAuth client resources from the client info ([88e11b6](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/88e11b6b26bf0a671c4e234a108e9359be196311))
* register the avatar delete OAuth scope ([ee3e58c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ee3e58c291da758bc575225127dea45a155b1659))
* require a type when creating a tenant ([b0a30ee](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b0a30ee930a3d0be025f970707154b90b0240590))
* resend the verification email to unverified users on sign-up ([c72b877](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c72b877218b882797fc274644689b1ad0fa00ffa))
* resolve github data for the api and migrate permissions to operation ids ([62c27a0](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/62c27a02a8105783fdc08273c2a4ae6e43c56138))
* return configured permissions as bitmasks on the detail endpoints ([3201f95](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/3201f956ae04e11c9e12783909da37d310bea55f))
* return the linked provider profiles in one request and keep the api key list plain ([1a1ad16](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1a1ad1611fd0484ef1c2ae913df585909cc82a1a))
* return the session source built from the provider and session ids ([fd8715d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/fd8715d2e752a6820f2de6324adbeb15b1ad5fed))
* rewrite the asset links to the ASSETLINK_HOST host ([3cd903c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/3cd903cd0427ef19305785936b99e240cd311a10))
* route preview social sign-in through the OAuth proxy ([d9fdf81](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d9fdf81c560ca6cfbbad56300fd5f1c36ce14520))
* scope Redis caches to sessions and clean them up when sessions end ([8df77a5](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8df77a54c8ad07c2b7177c53771f928d6761eacf))
* scope signing keys to users and add the internal signing key material endpoint ([2dfeb89](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2dfeb89a4d41c05796cfc509d988c2ff02a447e3))
* send a verification email on sign-up ([c2ab4bd](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c2ab4bd2677d33b44ea809142d97fb5b5fb83df7))
* send OIDC sign-ins to the SSO sign-in page ([481b2c1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/481b2c18233a7d566c34fbd5447edd2a1b8922e0))
* serve cached get-session responses only for live sessions ([b8a3638](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b8a3638e69118c03e42000a44f25af1dc322b7e4))
* serve security settings from Redis and move invalidation into repositories ([d14e33e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d14e33e9127faa902d98d913c83dfdca53441695))
* serve Worker Previews on a dedicated custom domain ([5bf5a01](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5bf5a015e03265ce448884fc2f4b6abc47c6486e))
* sign in through the linked account when a provider returns no email ([667e6f2](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/667e6f2d9a0b23b6a03c022daa4114e1ece10470))
* split Redis access into repositories and cache OAuth clients ([5a635cb](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5a635cbcbddfe182119798f85f8e3a043a219aa2))
* stage OAuth sign-ups as temporary users until registration completes ([5074b76](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5074b76885bff7586e14984d6e09dec9bb9a8463))
* start OAuth sign-in for native clients without linking ([17e3018](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/17e3018628e0703263355808cc555c3946690514))
* store provider avatars through the internal endpoint ([b8d471b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b8d471b09bfdda23baf2a3aff35ebd3e3d667b09))
* store sessions in Redis when REDIS_URL is set ([a9c81dd](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/a9c81dd5aa0eb49a1b4d9b9c47fb5e07288f72fe))
* store sessions in Upstash Redis over its REST API ([96df5dc](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/96df5dc2b1d9fd9d2e3887db6564c6bd6af604f3))
* store the public flag on the OAuth client info ([e65bcaf](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/e65bcafdde4d9627251b8c7f85cde9af1cb9c8eb))
* stream the linkable provider clients from a startup-refreshed cache ([c977a21](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c977a217e9ab98acd6077d76648ed0bf7ad8c9a1))
* stream the linked provider profiles over SSE and drop redundant token refreshes ([da3ab4c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/da3ab4cd94f1b6fc8938ca3711a6fdd7ddb36ef8))
* trust the preview build origins in the wrangler preview settings ([811c9c6](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/811c9c693717983e25b9ebb54f5def88bc4cf5b0))
* trust the wildcard preview build origins of accounts ([351aed4](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/351aed456bec8af270d9ba12d3814d32a5d2ff23))
* uninstall the GitHub App bot for a tenant ([315c609](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/315c609ff6790c15341e09b4180fcbd98c93f7cc))
* use the dedicated OAuth app credentials for signing key management ([df28ef5](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/df28ef507de1b22a63beaf6fc14eef29e2198d80))
* use the Minecraft link status for the provider stream and load it in parallel ([9b37a2a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/9b37a2ad2dea2050d66e62dcfedeb8ed58fcd1f0))
* use the permission-gated avatar endpoints and add the avatar delete permission ([5bf8b05](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5bf8b05806494e20b4883678368b3e8dc1cf1aae))
* validate the session filters with zod ([7db369c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/7db369ccbddc773e6752afe9243f7fdfdd30e744))
* wire the GitHub App client credentials as GH_APP_CLIENT_ID and GH_APP_CLIENT_SECRET ([7946ebd](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/7946ebd78e938ccb1f41d0f69061e2e94aef15e7))
* wire the GitHub App ID, slug and private key through GH_ names ([092c818](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/092c81891b3da7e28edf81b9694253c1828f9571))


### Bug Fixes

* accept both client authentication methods and root discovery URLs ([dc9016b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/dc9016b3b516aa3589e3e635ea1203d82c0dc865))
* accept Google ID tokens for additional clients and link Google to Firebase accounts ([993be79](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/993be7934fec61e4db869b9a82d4b28dfc381eba))
* accept native callback URI in OAuth link request ([206436b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/206436bcd575dece688ae680b649e2fc61185d3d))
* accept null user names and emails in the Redis session value ([1536fc3](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1536fc315eaecdeb76f30e0def99b8b7f7491a46))
* add a migration for the auth tables missing from the history ([7b2231d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/7b2231de26e8cc83a9fc99a1868475bfb55c7f88))
* add the missing users columns and log the cause of request errors ([8debb30](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8debb301a492a97daa90a7b6adc26a1830421914))
* allow dynamic client registration for MCP clients ([4a9bdbc](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4a9bdbc317daf17e7b4d748bd72c31c2b2bc2cc3))
* allow rotated refresh tokens to be replayed within a short interval ([2ad97a2](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2ad97a2c5823503439051708dc85139d45044393))
* allow the Turnstile header and cache CORS preflights ([9ea1fba](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/9ea1fba79013e9c51cabda6437be88045ccd3328))
* allow the user's own profile update through the auth layer ([4206e39](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4206e3990735dc5d86a193b22a1cbe29e4c58fdf))
* apply the client info public flag to the client auth method ([ae71366](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ae713666200f8ffebb2984ffdfea924c493f21b6))
* authenticate to GitHub Packages with the standard GITHUB_TOKEN ([e328b04](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/e328b04515c0469c3755dafef26ced438e9da844))
* await the verification email after completing a temporary signup ([f554f70](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f554f70753f83f17dbe0633d58cfafb7a343cf47))
* bind the existing KV namespace of the dev-api-auth worker ([54dd921](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/54dd9212dd3c7f18d0aa0cc0fc0c022961b12cb6))
* bind the verification resend KV namespace in production and preview ([4b51fd8](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4b51fd8ef1c695c6f7d1c1d4c55e01e36030035d))
* block secret rotation for device and public clients ([2c13f99](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2c13f992997453d9d3076c46c6338b1b42a68d8d))
* build the GitHub App installation URL from the app public link ([25c8db1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/25c8db123ff32be5fe78676040e895b5534a84f0))
* bump drizzle-kit so it can load the config with an es2023 target ([73ffa27](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/73ffa27f3aa485c6c2941322b6129a1fc8f81008))
* carry the reason for github_app_not_configured as error issues ([31f514c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/31f514ca081c456d9ed3db152185931ad7d1efde))
* convert the GitHub App private key from PKCS[#1](https://github.com/Karasu-Lab/api-auth.karasu256.com/issues/1) to PKCS[#8](https://github.com/Karasu-Lab/api-auth.karasu256.com/issues/8) ([94a671a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/94a671a0b8acb82f1b22dc131f5c94fdba6af564))
* create the tables the migration history assumes before the first migration ([4caca04](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4caca04d41dfdff9f23c68f8af3e3cae7920d422))
* declare the accounts MCP endpoint as an OAuth resource ([2e257d0](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2e257d01bede0df9dde4b6c816ae76309a5e9113))
* declare the GitHub App environment names for the deploy ([8c6f86c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8c6f86cc604cb71006b3208c947e4c92a6c6e629))
* define the required worker URLs in wrangler for production and preview ([cb9821b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/cb9821bd533055c799a54f5586b7bdd4bca4b013))
* define the worker variables in wrangler for production and preview ([4074843](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/407484335b009611bbc74fffd90e5502440ea7f3))
* delete the stored provider avatar when unlinking ([d829f68](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d829f687ed74e0a28f19fd51f140c8ad4a04b4c2))
* disable Turnstile verification when its variables are not set ([08d2ea4](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/08d2ea420408fe5b6a7e72fa288fcd689763ba43))
* do not cache an empty JWKS ([501bbb7](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/501bbb7bf779a66c9c3af82c2bbf1033dcdd9584))
* do not cache or serve cached get-session responses when the cache is disabled ([e7481cc](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/e7481cc0752e57c72381f1e68f97cd8c4cd9f8ac))
* do not mark temporary sign-ups as email verified on completion ([079d880](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/079d880c5d3c697f381405fb7b2378b8f5706067))
* do not require the OAuth proxy secret to list providers ([93936ff](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/93936ff21efd9dc952c0405af1e5908890556586))
* drop the tenant installation record when GitHub reports it missing ([870425d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/870425d1c7ecbd682ea31c4eea0dea2d19171146))
* enable auto-merge on the repository before the bot pull request and surface GraphQL errors ([3b2d96e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/3b2d96e5d9b29ec49e1d45fb82e7ceba850a2c76))
* fetch the X profile from the v1.1 API ([be90875](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/be9087599341f22f0112b91df53e72641bf32d68))
* fetch the X profile ourselves and log why it fails ([2efce63](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2efce632902bca7f20d94adf4c42650d71063cff))
* forward the resolved account id when unlinking and log failures ([163ec45](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/163ec450bb8ff6ccf474884ffcabc29b104c22d3))
* host the preview on a separate dev-api-auth worker ([a76212f](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/a76212f4fa2413af9d9d552c9e944ba5dc514e43))
* hyphenate the remaining colon-separated Redis keys ([604a9e8](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/604a9e88252bb3e20048bb5b623957f690e529b4))
* import log from its own subpath to keep Next.js out of the bundle ([f2661dd](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f2661ddfd170aa57bd1234cc9ebb9471ea45e133))
* issue a signed access token in the MCP session token test ([281eb9b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/281eb9b2b9c364f7e6dc42dbcfea40da27c1c223))
* keep delegated request bodies intact ([1c17a79](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1c17a79f2134b145cc51d0fa92f76aa8d1639d75))
* keep derived provider profiles resolvable after the stored access token expires ([0d1a317](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/0d1a3174eb80c35a8c74acc384b9f85cdccc8714))
* keep verification values and rate limits out of Redis ([5bfd4be](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5bfd4beba0fc500f04ae53b07c4a6969b53ea600))
* keep verification values out of Redis ([7c400e1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/7c400e1dd5161e628b1bb3dddc99811ed9dad63c))
* link newly registered OAuth clients to the MCP resource by default ([079fad8](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/079fad8962423bba7bc70fd6e9e916d96f9a2a49))
* link OAuth clients to the stored resource id ([5d97ca1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5d97ca153010effee1e418a41a5de8324736084f))
* log the Resend error when the sign-in code email is rejected ([88e2eb7](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/88e2eb795911c902fa0eb28dc9bf82787814f5f8))
* log unclassified OAuth flow errors to the console ([4968e0a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4968e0adc7b80ffcce94c23591bfe597afba2a42))
* log unexpected errors in the error pipeline ([e72ce5e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/e72ce5eb46ff32ff84966920e505124d24950abf))
* merge bot pull requests directly when the branch has no protection rules ([dbeacf3](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/dbeacf3f5f9143032b7f681113c6e0667411165e))
* migrate every schema table and run preview migrations on branch pushes ([42a9745](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/42a9745dee82a663c9a9f91c0c7a1dba0031eb3a))
* migrate the preview database with the preview environment DATABASE_URL ([8d6c949](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8d6c949c448a149e16ab0686faa36b7c34958a35))
* mirror the production account linking config in the flow test ([15ff6a0](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/15ff6a0590b5bea9b4c38fee04961436e8922cd4))
* mock the workers module in the linkable providers test ([a5a2eb9](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/a5a2eb91da21a026bf8dcb941b3cafdfdd914718))
* name the JWKS Redis key jwks-keys ([8d61aa1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8d61aa1fe146257d421ab58ba9ef02bed7cbf123))
* name the missing signing key in the material endpoint error ([16727be](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/16727bee2759bd9adef11012752ca15dda694ff2))
* name the missing values in the github_app_not_configured error ([8465b3c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/8465b3cd8700459c4058fb131da63c4a32f93a92))
* parse the GitHub App credentials with zod and convert the errors to issues ([78f2ebf](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/78f2ebff643bdbc6f81dd610223c96953d432527))
* pass REDIS_URL to the deployed worker ([7c44dc9](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/7c44dc98bf2b6f9c248f2bfa9f6999154f6d8832))
* pass the parsed body through the dispatch context ([2f86654](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2f86654ce99ef6b95e9a6a8737ea12de842bf8f1))
* pass the vars and secrets contexts to WorkersDeploy ([28fa975](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/28fa975a25baa184da4634a86e58822bddc38332))
* pass the vars and secrets contexts to WorkersDeploy ([2eb0f61](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2eb0f61508d54a2d1d9845b923595ec56c57f775))
* pin the dev KV namespace id ([206ce0a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/206ce0aa4b527f4fdfbaf70ab5468eb02407194a))
* present a signed session cookie when exchanging the MCP session token ([41029e1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/41029e18e1c9426fd18ff4a797af326748c1af63))
* read the GitHub App credentials under their GH_ names ([f305c95](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f305c95a70ffef92799baa007ae53cfbd0260048))
* read the Hyperdrive connection string lazily ([357785b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/357785b12d109ab36bdbbf815c337915ed113b15))
* read the Neon project ID from the repository variable ([e8ba666](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/e8ba6661de3e89bf5d82b25a8534409807ed10bc))
* rebuild the request from the parsed body before dispatching ([c0d3de5](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c0d3de58b76ffe0759375433f0da937b439fbebc))
* reconcile the client auth method when listing the client info ([40ca800](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/40ca80083204238a8b91d4f7d488ae48b8be9139))
* register the device grant with the OAuth provider ([26b175c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/26b175cae9d7fe0c2cc2ed698322bf2a0bd7f6b3))
* reject a sign-in that conflicts with a session this device already holds ([81a693d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/81a693dbb66bd7c052507c43536ea0fd88efa660))
* remove the linked package deletion endpoint ([032f1f9](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/032f1f93e469e7ad1737e0016d1f2ce5af8697aa))
* report derived providers as linked when the Xbox account exists ([f35bd31](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f35bd3163e20f1a9322cb9035bdbf1e7226663da))
* require BASE_DOMAIN outside local so the session cookie is shared ([18678de](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/18678dea3a42978077c8e9cfe8bdd80b18297d2c))
* resolve the environment lazily so a fresh Worker can deploy before its secrets ([1cc724d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1cc724d711f7d2499dbba3ddf29a5c0cf40cebe7))
* resolve the MCP session through the internal adapter and sign the JWT directly ([d2d208f](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d2d208fb5afa3467a31d554c13f05fcc7a76717c))
* restore the original state from proxied OAuth callbacks ([ea25734](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ea25734c22a4c319a129f0a5390f62f02cb6bc68))
* return a code and message in the auth error responses ([de80542](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/de8054292e1798db3f10b254af8a20ba9addf3c8))
* return the CDN public avatar URL from profile retrieval ([45c80ef](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/45c80ef72fcaeae29473d069301c6fd6add334a1))
* route every request error through one handler and name the invalid variables ([f6cf6f1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f6cf6f1950eede016be7f737fca4785936baf53b))
* run the migration script through tsx ([5eedcf8](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5eedcf8fae7b5d151ce9c9b2178240a0e07bf45d))
* send a user agent when fetching the GitHub user info for the OAuth providers ([27e74d2](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/27e74d23e4d31c05325c83bcf1e46407c8f83ca4))
* send oauth_token as a query parameter to X access_token ([292081c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/292081c4412e8eec314a301d391bee9f2ad4835f))
* send oauth_verifier as a query parameter to X ([359fe32](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/359fe32dfc972f5e0005463bf824ca7a6cc43a38))
* send production social sign-in through the OAuth proxy host ([ab07044](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/ab070445647743b4b8f014ab7cb5b6915b99407a))
* send the Minecraft launcher user agent to Minecraft services ([4afc53b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4afc53bfbc5e8dd83316b7e925161a12d6dfb57d))
* set RESEND_FROM_EMAIL to no-reply@karasu256.com in wrangler ([c274d00](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c274d001a4706680d9e6c6908e9ae05860baefb1))
* set the additional Google client IDs in wrangler vars ([9561e28](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/9561e28485d2cb5baa279d2856ecd0b1597be6f7))
* set the cookie base domain in wrangler ([88c4ab5](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/88c4ab558e71e980265acefef48000b07e2c7f53))
* set the preview Google client IDs in wrangler vars ([d2b7e8c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d2b7e8c6ae8334bacf56f6842b5e4bb8addc30cb))
* set the resource link when a client registers ([128e1af](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/128e1afb602cd43127da8fb32ada8a579893a6e7))
* sign ID tokens with RS256 ([e4bf130](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/e4bf130f0852e63c6c64cdaeb3b6c07bda2dad94))
* sign in with X over OAuth 1.0a ([03e6818](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/03e68186bc2b865a5098a618219827854d2a2718))
* sign the MCP session cookie with the padded base64 signature ([99145e1](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/99145e14ef5bbf232d40b1f57b1c9d673aa1dadc))
* skip the redis-on-workers postinstall script ([acabad3](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/acabad3d7f8382f1d754c65ff034e4cbbfbe310f))
* skip the Turnstile protection in the local and preview environments ([2c9a52b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2c9a52b8d14a2f588a27eddef04e593444aa5f64))
* skip the verification resend limit when its KV namespace is not bound ([f9cb5f3](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f9cb5f3c1835eb17393bc44d38cf6b9b9ddbbf57))
* start generic provider sign-in through the social endpoint ([58b2a42](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/58b2a42e40d05c58268fc9ef49e6c7b07523e3e7))
* stop Elysia from consuming request bodies before the auth handler ([1c158d7](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/1c158d77674269810847b3c94bc883844433209c))
* stop Elysia from consuming the OAuth start request body ([93cf84a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/93cf84adb1218255d9d53f0232fa27895bde2ecb))
* stop provider sign-ins from overwriting the stored profile ([a69703c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/a69703c9bdc2addb81142605e3a9f3f6f080d58e))
* stop rewriting the X profile image URL ([4fda208](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/4fda208978d53f7ff68a5a5da30fe7e924f74531))
* stop validating session sources in api-auth ([070937b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/070937b522cb55870d2cb4485d5c7dac08dc0d82))
* store the resource identifier on OAuth client links ([c937f33](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c937f33ed1cead941e54891a737d0ed44b3ad77d))
* support generic native OAuth linking ([5f611af](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/5f611af822684ca8c83582c389bb166ec24c935a))
* surface Minecraft login and profile failures instead of returning null ([b2fb65b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/b2fb65b5f71ec50b75d56cec55cd787935a858f8))
* sync the X and Discord client IDs to the Worker ([352174a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/352174a2adf669084a392636b7863fb64bea78d4))
* take the MCP resource URL from the environment configuration ([cd9c35c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/cd9c35c894682fa2c3caec4611a80bfa40edc0e0))
* talk to Redis over Workers sockets instead of ioredis ([d760c3a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d760c3aeb160cb7145909f263806499d60b51cd5))
* throw NotFoundError when no dispatch matches ([d2dab4f](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d2dab4f7fdf4296ca595a59aa6d12b2e181a4bf9))
* trust the GitHub providers for account linking and resolve the installation when the callback omits its id ([c1d6b6e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c1d6b6e998b34ad8996f945a566355d19554a4da))
* type the clients stream event locally ([3c37fab](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/3c37fab7d9a25676545f6259c2c6c69cd74f94e2))
* use dev.karasu256.com as the WebAuthn RP ID in preview ([c09babf](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/c09babfbd18cae1bad9f41460aecb58d163d8751))
* use the dev- preview domains in the wrangler preview settings ([854ca4c](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/854ca4ca7a7d84867bfaf0160913dd0341294057))
* use the provider user id as the email when a provider returns no email ([d46e47b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/d46e47b681c4391d5b0b78ac5df4e7a5eadc32c4))
* use the Xbox Live relying party for XSTS authorization ([532561e](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/532561e12da954c7d5ae68032f8cdd860ef897c5))
* validate REDIS_URL as a plain string so the worker can start ([7875a2d](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/7875a2db811be021f83b2f06d35afed9dcd87712))


### Performance Improvements

* read session sources from Redis on get-session ([f18d43f](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/f18d43f69358f3f580eb09f3bc4057ecc90a499e))
* serve the JWKS from Redis on get-session ([abbc48a](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/abbc48a5e7c9bd6d59884caa9be5b0a4d7417cea))


### Reverts

* return a code and message in the auth error responses ([2e62137](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/2e62137a6b799f63ac4b7e8dbaedb9fa34dea87f))
* stop excluding the Turnstile settings from the preview deploy ([009609b](https://github.com/Karasu-Lab/api-auth.karasu256.com/commit/009609b1fc72327eb04ba5d996fb11941c7129c8))
