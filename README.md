# alchemy-scaleway

[![CI](https://github.com/bjorntech/alchemy-scaleway/actions/workflows/ci.yml/badge.svg)](https://github.com/bjorntech/alchemy-scaleway/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/%40bjorntech%2Falchemy-scaleway/latest?style=flat-square)](https://www.npmjs.com/package/@bjorntech/alchemy-scaleway)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue?style=flat-square)](./LICENSE)

Scaleway providers for [Alchemy v2](https://v2.alchemy.run/).

This package follows Alchemy's custom-provider model: resources are declared with `Resource`, lifecycle implementations are registered with `Provider.effect`, credentials resolve through an `AuthProvider`, and all Scaleway providers are exposed as a single `Scaleway.providers()` layer.

Resources are designed around useful deployment workflows rather than raw Scaleway API endpoints. Low-level resources remain available, while higher-level resources may hide provider quirks, apply defaults, wait for readiness, and return application-useful outputs such as URLs.

## Compatibility

| `@bjorntech/alchemy-scaleway` | `alchemy` (peer) | `effect` (peer)                 | Notes                                                                                                                                                                            |
| ----------------------------- | ---------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `0.8.2-beta.88`               | `2.0.0-beta.88`  | `~4.2.0`                        | Updates the provider to Alchemy beta.88 and the published Effect 4.2.0 line, including synchronized Effect platform packages.                                                                 |
| `0.8.1-beta.85`               | `2.0.0-beta.85`  | `^4.1.0`                        | Updates the provider to Alchemy beta.85 and the published Effect 4.1.2 line, including synchronized Effect platform packages and the shared Scaleway DNS adapter.                |
| `0.8.0-beta.80`               | `2.0.0-beta.80`  | `^4.0.0`                        | Updates the provider to Alchemy beta.80 and the published Effect 4.0.0 line, including synchronized Effect platform packages and the beta.80 profile/auth workflow.              |
| `0.7.18-beta.72`              | `2.0.0-beta.72`  | `>=4.0.0-beta.100 \|\| >=4.0.0` | Fixes `ContainerImageMirror({ allPlatforms: false })` digest selection for multi-arch sources by defaulting to `linux/amd64`, so repeat plans go noop after a successful mirror. |
| `0.7.16-beta.72`              | `2.0.0-beta.72`  | `>=4.0.0-beta.100 \|\| >=4.0.0` | Updates compatibility to Alchemy beta.72 and Effect beta.107; `ScalewayError` now uses the beta.107 `Schema.TaggedError` pattern.                                                |
| `0.7.15-beta.67`              | `2.0.0-beta.67`  | `>=4.0.0-beta.100 \|\| >=4.0.0` | Refuses clean-state Instance creates that would implicitly move an already-attached public IP; existing `.alchemy` state remains compatible with no migration.                   |
| `0.7.13-beta.62`              | `2.0.0-beta.62`  | `>=4.0.0-beta.98 \|\| >=4.0.0`  | Hardens DNS zone ambiguity handling, adds explicit DNS record takeover semantics, and removes legacy `alchemy-effect` package metadata.                                          |
| `0.7.12-beta.62`              | `2.0.0-beta.62`  | `>=4.0.0-beta.98 \|\| >=4.0.0`  | Preserves existing `FlexibleIp` server attachment when `serverId` is omitted; use `serverId: null` to detach.                                                                    |
| `0.7.11-beta.62`              | `2.0.0-beta.62`  | `>=4.0.0-beta.98 \|\| >=4.0.0`  | Updates compatibility to Alchemy beta.62 and Effect beta.98.                                                                                                                     |
| `0.7.10-beta.59`              | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Reports exact same-name Container conflicts and resolves `ContainerImage.dockerfile` relative to `context` when no cwd-relative file exists.                                     |
| `0.7.9-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Recovers interrupted Instance creates, retries transient post-Project IAM propagation errors, and adds Bucket project scoping.                                                   |
| `0.7.8-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Verifies mirrored tags are pull-visible before dependent container updates and retries transient image-pull visibility errors.                                                   |
| `0.7.7-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Skips redundant mirror tag updates when the destination tag already points at the desired digest.                                                                                |
| `0.7.6-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Improves container deploy failure diagnostics and skips redundant mirror copies after interrupted deploy retries.                                                                |
| `0.7.5-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | `ContainerImageMirror` emits registry-copy progress notes and accepts per-operation timeout budgets.                                                                             |
| `0.7.4-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Containers must reach `status: ready` (not just expose an endpoint) before companions deploy; failed deploys surface as `ContainerDeployFailed`.                                 |
| `0.7.3-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Waits for public DNS (`1.1.1.1`/`8.8.8.8`) CNAME propagation before creating Scaleway Serverless custom domains.                                                                 |
| `0.7.2-beta.59`               | `2.0.0-beta.59`  | `>=4.0.0-beta.84 \|\| >=4.0.0`  | Updates compatibility to Alchemy beta.59 and Effect beta.84.                                                                                                                     |
| `0.7.1-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Moves the package to `@bjorntech/alchemy-scaleway` and requires smoke-test DNS zones from environment variables.                                                                 |
| `0.7.0-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds `ContainerImageMirror` (pure-TypeScript registry copy, no external binary) and `Container.imageDigest` redeploy tracking.                                                   |
| `0.6.4-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Retries transient `ContainerImage` registry failures during Docker login and push.                                                                                               |
| `0.6.3-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Serializes same-registry `ContainerImage` pushes and cleans up Docker login locks reliably.                                                                                      |
| `0.6.2-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Retries transient Docker login failures for more reliable parallel `ContainerImage` deploys.                                                                                     |
| `0.6.1-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Fixes shared DNS zone references across projects and adds isolated DNS smoke coverage.                                                                                           |
| `0.6.0-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds bundled Function source, managed Function domains/crons, and async Function deletion stabilization.                                                                         |
| `0.5.1-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Fixes recovery from already-persisted Instance replacements with attached Flexible IPs.                                                                                          |
| `0.5.0-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds Serverless Functions and fixes Instance replacement, Secret deletion, and smoke cleanup behavior.                                                                           |
| `0.4.4-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Fixes retained managed-project recovery and custom-domain partial-create recovery.                                                                                               |
| `0.4.3-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Fixes custom-domain retry stabilization and same-registry Docker login concurrency.                                                                                              |
| `0.4.2-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Fixes `DatabaseInstance` deletion verification before state removal.                                                                                                             |
| `0.4.1-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Fixes Docker context hashing, DNS zone semantics, and interrupted cleanup recovery.                                                                                              |
| `0.4.0-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds `ContainerImage`, public image helpers, and retained resource rediscovery.                                                                                                  |
| `0.3.1-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds Managed Database `DatabaseInstance` and open-ended Scaleway readiness waits.                                                                                                |
| `0.2.0-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds Project lifecycle, managed project defaults, and Scaleway Object Storage-backed state.                                                                                      |
| `0.1.5-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds DNS resources, custom-domain smoke coverage, and detached Instance volume cleanup fixes.                                                                                    |
| `0.1.4-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds Instance cloud-init support and managed SBS volume cleanup.                                                                                                                 |
| `0.1.3-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Adds Scaleway networking and Instance resources; smoke test uses Alchemy CLI stack workflow.                                                                                     |
| `0.1.2-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Public beta; pins Alchemy's Effect test helper dependency to beta.74.                                                                                                            |
| `0.1.1-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Public beta with live smoke coverage.                                                                                                                                            |
| `0.1.0-beta.51`               | `2.0.0-beta.51`  | `4.0.0-beta.74`                 | Private beta.                                                                                                                                                                    |

## Install

```sh
bun add alchemy@2.0.0-beta.88 effect@4.2.0 @effect/platform-bun@4.2.0 @effect/platform-node@4.2.0 @effect/platform-node-shared@4.2.0 @bjorntech/alchemy-scaleway
```

### Beta.88 migration

Beta.88 requires published Effect `4.2.0` and synchronized
`@effect/platform-bun`, `@effect/platform-node`, and
`@effect/platform-node-shared` `4.2.0` packages. The package keeps the
beta.80 profile/auth and nested Effect service conventions described below.

The beta.80 migration replaces the older login flow with named profiles. For an existing
Scaleway account, inspect the selected profile and explicitly reconfigure it:

```sh
bun alchemy profile show --profile default
bun alchemy profile edit --profile default --reconfigure Scaleway
```

Create and configure a separate profile with
`bun alchemy profile create <name>` followed by
`bun alchemy profile edit --profile <name> --add Scaleway`. Existing Scaleway
stored credentials may require this explicit reconfiguration; do not assume an
older stored configuration migrates automatically. Use `--profile <name>` or
`ALCHEMY_PROFILE` to select a profile. The existing `SCW_*` environment
credential contract remains unchanged. `ScalewayAuth`, `ScalewayCredentials`,
`ScalewayClients`, `ScalewayClientsLive`, `fromAuthProvider()`, and
`buildScalewayClients()` are exported for custom integrations.

The beta.80 migration changes the implicit stage used by a bare deploy from `dev_$USER` to
`live_$USER`. Do not run a bare deploy expecting it to reuse an existing
development stage. Preserve an existing stage explicitly with `--stage <name>`
or `ALCHEMY_STAGE=<name>`. The old `STAGE` environment variable is no longer
read. The smoke scripts' `SCW_*_STAGE` controls are provider-specific and remain
unchanged.

The migration also updates the public low-level auth/client services. Direct
Effect consumers now retrieve the service effects before using them:

```ts
import * as Effect from "effect/Effect";
import { ScalewayClients, ScalewayCredentials, providers } from "@bjorntech/alchemy-scaleway";

const program = Effect.gen(function* () {
  const credentials = yield* yield* ScalewayCredentials;
  const clients = yield* yield* ScalewayClients;
  return yield* clients.containers.getContainer("container-id");
}).pipe(Effect.provide(providers()));
```

`ScalewayCredentials` and `ScalewayClients` are Effect services whose values
are effects. `ScalewayClientsLive` builds the client service from resolved
credentials, while `fromAuthProvider()` supplies the credential service for a
custom layer composition. Resource declarations and their resource props are
unchanged. The package ships compiled JavaScript with declarations in `dist/`;
Bun resolves the raw TypeScript in `src/` through the `bun` export condition.
Consumers no longer need `"allowImportingTsExtensions"` or to typecheck the
package's sources under their own compiler settings.

## Credentials

The `env` auth method reads:

```sh
SCW_SECRET_KEY=...
SCW_ACCESS_KEY=...              # optional, required for Object Storage
SCW_DEFAULT_PROJECT_ID=...      # optional, required for project-scoped resources unless set per resource
SCW_DEFAULT_REGION=fr-par       # optional, defaults to fr-par
SCW_API_URL=https://api.scaleway.com # optional, defaults to https://api.scaleway.com
```

The `stored` auth method is configured through `alchemy profile edit --add Scaleway` and writes credentials under `~/.alchemy/credentials/{profile}/scaleway-stored.json`. Use `--reconfigure Scaleway` to refresh an existing stored account.

Scripts and agents can configure a profile without prompts. `--set` takes `name=value`, `name=env:VAR` or `name=-` (stdin), so the secret stays out of shell history:

```sh
bun alchemy profile create ci-deploy
bun alchemy profile edit --profile ci-deploy --add Scaleway --method stored \
  --set secretKey=env:SCW_SECRET_KEY --set accessKey=env:SCW_ACCESS_KEY \
  --set projectId=<project-id> --set region=fr-par
```

`--method stored` accepts `secretKey` (required), `accessKey`, `projectId`, `region` (defaults to `fr-par`) and `apiUrl`. `--method env` takes no fields and reads the `SCW_*` variables above at use time. With `CI=true`, Alchemy skips profiles and reads the environment directly.

`Project` requires an explicit `organizationId` prop. The API key must have Account/Organization-level permissions to create, update, or delete Scaleway projects.

When a stack declares exactly one `Scaleway.Project`, new project-scoped application resources in the same deploy use that managed project unless the resource or `Scaleway.providers({ project })` sets a project explicitly. In that case, deploying the stack creates the project and then creates those resources in it. Existing beta stacks that should keep creating resources in `SCW_DEFAULT_PROJECT_ID` can set `providers: Scaleway.providers({ project: process.env.SCW_DEFAULT_PROJECT_ID })`. Resources that already exist in state keep their persisted project for backward compatibility. Remote state still uses `SCW_DEFAULT_PROJECT_ID` for its default bucket name, and DNS resources (`DnsZone`/`DnsRecord`) default to `SCW_DEFAULT_PROJECT_ID` unless `project` is set explicitly.

### Live Smoke Test

The production smoke test is opt-in and creates billable Scaleway resources before deleting them. Run it only with credentials for a test project:

```sh
SCW_LIVE_TEST=1 op run --environment <1password-environment-id> -- bun run smoke:scaleway
```

`op run --environment` requires the 1Password Environment ID, not the environment name.
This flag requires the beta 1Password CLI version that supports Environments.

The test reads `SCW_SECRET_KEY`, `SCW_ACCESS_KEY`, `SCW_ORGANIZATION_ID`, `SCW_DEFAULT_PROJECT_ID`, `SCW_SMOKE_DNS_ZONE`, `SCW_DEFAULT_REGION`, optional `SCW_DEFAULT_ZONE`, and `SCW_API_URL` from the environment, and requires a working local Docker CLI. It creates and deletes a managed Scaleway project, then verifies new project-scoped resources are created in that project while DNS/domain resources stay explicitly scoped to `SCW_DEFAULT_PROJECT_ID`. It also creates Containers, builds and pushes a `ContainerImage` through Registry, bundles and deploys a Serverless Function from `SCW_SMOKE_FUNCTION_MAIN`, reconciles a Function-managed cron, creates a custom Function domain after its DNS record exists, creates a custom container domain under `SCW_SMOKE_DNS_ZONE`, DNS records, a child DNS zone, Managed Database for PostgreSQL/MySQL, Object Storage, VPC, VPC route, security group, flexible IP, Instance, and private NIC resources. VPC connectors are billed as VPC Peering and are skipped by default; set `SCW_SMOKE_EXPENSIVE_NETWORK=1` only when explicitly testing that charged path. Secret Manager coverage is skipped by default because deleted secrets remain scheduled for deletion and can temporarily block project deletion; set `SCW_SMOKE_SECRETS=1` only when explicitly testing that path. Set `SCW_SMOKE_DNS_LABEL` to override the smoke-test DNS label; set `SCW_SMOKE_DNS_DOMAIN` when the registered Scaleway domain is not the last two labels of `SCW_SMOKE_DNS_ZONE`.

By default each smoke run uses a random Alchemy stage and resource prefix. If a run is interrupted, rerun with the same `SCW_SMOKE_RUN_ID`, or set both `SCW_SMOKE_STAGE` and `SCW_SMOKE_PREFIX`, so Alchemy can reuse the same local state and destroy or reconcile the same resources.

The negative Flexible IP smoke test is separately opt-in. It intentionally deploys a Flexible IP with invalid reverse DNS, expects the deploy to fail, then audits and deletes any leaked tagged IPs before failing the test if cleanup regressed:

```sh
SCW_LIVE_NEGATIVE_TEST=1 op run --environment <1password-environment-id> -- bun run smoke:scaleway:negative
```

The DNS smoke test is also separate and does not run the full production smoke stack. It creates a temporary app project, references an existing shared DNS zone from that app project, writes one TXT record into the zone's live project, destroys the stack, then verifies the shared zone was retained and the temporary record was removed:

```sh
SCW_LIVE_DNS_TEST=1 op run --environment <1password-environment-id> -- bun run smoke:scaleway:dns
```

It reads `SCW_SECRET_KEY`, `SCW_DEFAULT_PROJECT_ID`, `SCW_DEFAULT_REGION`, `SCW_SMOKE_DNS_ZONE`, optional `SCW_DNS_SMOKE_ZONE`, `SCW_DEFAULT_ZONE`, `SCW_API_URL`, `SCW_NEGATIVE_SMOKE_RUN_ID`, `SCW_NEGATIVE_SMOKE_STAGE`, `SCW_NEGATIVE_SMOKE_PREFIX`, and `SCW_NEGATIVE_SMOKE_REVERSE`.

## Usage

```ts
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";
import * as Redacted from "effect/Redacted";
import * as Scaleway from "@bjorntech/alchemy-scaleway";

export default Alchemy.Stack(
  "scaleway-demo",
  { providers: Scaleway.providers() },
  Effect.gen(function* () {
    const namespace = yield* Scaleway.Namespace("ApiNamespace", {
      description: "Demo namespace",
    });

    const registry = yield* Scaleway.RegistryNamespace("Registry", {
      description: "Demo container images",
      public: false,
    });

    // `dockerfile` preserves existing cwd-relative paths when they exist;
    // otherwise it is resolved relative to `context`.
    const apiImage = yield* Scaleway.ContainerImage("ApiImage", {
      registry,
      context: ".",
      dockerfile: "docker/api/Dockerfile",
      repository: "api",
      tag: "latest",
    });

    const apiToken = yield* Scaleway.Secret("ApiToken", {
      description: "Token used by the API",
      value: Redacted.make(process.env.API_TOKEN!),
    });

    const database = yield* Scaleway.DatabaseInstance("Database", {
      engine: "PostgreSQL-15",
      nodeType: "db-dev-s",
      userName: "app",
      password: Redacted.make(process.env.DB_ADMIN_PASSWORD!),
      volumeType: "sbs_5k",
      volumeSize: 30_000_000_000,
    });

    const vpc = yield* Scaleway.Vpc("Network", {
      routing: true,
      customRoutesPropagation: true,
    });

    const privateNetwork = yield* Scaleway.PrivateNetwork("PrivateNetwork", {
      vpc,
      subnets: ["10.10.0.0/24"],
    });

    yield* Scaleway.VpcAcl("VpcAcl", {
      vpc,
      defaultPolicy: "drop",
      rules: [{ protocol: "TCP", action: "accept", destinationPort: 443 }],
    });

    yield* Scaleway.VpcRoute("PrivateRoute", {
      vpc,
      destination: "10.20.0.0/24",
      nextHop: { type: "privateNetwork", privateNetwork },
    });

    const api = yield* Scaleway.Container("Api", {
      namespace,
      image: apiImage.ref,
      secretEnvironmentVariables: { API_TOKEN: Redacted.make(process.env.API_TOKEN!) },
      port: 3000,
      protocol: "http1",
      privacy: "public",
      domains: ["api.example.com"],
      crons: [{ schedule: "0 * * * *", destination: { httpPath: "/jobs/hourly" } }],
    });

    const bucket = yield* Scaleway.Bucket("Uploads", {
      versioning: true,
    });

    // Apex DNS zones must already be registered or validated in Scaleway.
    const zone = yield* Scaleway.DnsZone("DnsZone", {
      domain: "example.com",
    });

    yield* Scaleway.DnsRecord("ApiDns", {
      zone,
      name: "api",
      target: api,
    });

    return {
      apiUrl: api.url,
      imagePrefix: registry.imagePrefix,
      secretId: apiToken.secretId,
      databaseEndpoint: database.endpointHostname ?? database.endpointIp,
      bucket: bucket.bucketName,
      privateNetworkId: privateNetwork.privateNetworkId,
    };
  }),
);
```

## Remote State

`Scaleway.state()` stores Alchemy state in a Scaleway Object Storage bucket, using Scaleway's S3-compatible API. When `bucket` is omitted, the provider uses `alchemy-state-${SCW_DEFAULT_PROJECT_ID}` and creates it on first use if it does not exist. `prefix` isolates projects, stacks, or environments sharing the same bucket and defaults to `alchemy/state`.

```ts
export default Alchemy.Stack(
  "scaleway-demo",
  {
    providers: Scaleway.providers(),
    state: Scaleway.state({
      region: "fr-par",
      prefix: "alchemy/project-a",
    }),
  },
  Effect.gen(function* () {
    // resources
  }),
);
```

`Scaleway.state()` brings its own Scaleway credentials, clients and auth provider, like `Cloudflare.state()`, and resolves credentials on first use. Use `objectStorageState()` to compose those layers yourself.

Remote state requires `SCW_ACCESS_KEY` plus `SCW_SECRET_KEY`. `SCW_DEFAULT_PROJECT_ID` is used only to derive the default bucket name; the Object Storage credentials decide which project/account owns the bucket. Bucket names are globally unique, so pass `bucket` explicitly if the derived name is unavailable or if you want a shared state bucket. For multiple Scaleway projects, either use separate buckets or separate prefixes such as `alchemy/project-a` and `alchemy/project-b`. Do not run concurrent deploys against the same `bucket + prefix + stack + stage`; the Object Storage backend does not provide a distributed lock.

## Resources

- `Project` - Scaleway Account project lifecycle. Requires `organizationId`; changing `organizationId` replaces the project, while name and description update in place. If exactly one `Project` is declared, new application resources use it unless they set `project` explicitly or the provider is configured with `providers({ project })`. Same-name project rediscovery requires explicit adoption because Scaleway projects do not expose a reliable ownership marker.
- `Namespace` - Scaleway Serverless Containers namespace lifecycle.
- `Container` - Scaleway Serverless Container lifecycle with deployment readiness polling, optional custom domains, and optional cron triggers.
- `ContainerImage` - Local Docker image build and push lifecycle for Scaleway Container Registry. It logs in with `SCW_SECRET_KEY`, runs `docker build`, runs `docker push`, returns content-tagged `ref` plus requested-tag `stableRef`, and can feed `Container.image` directly.
- `ContainerImageMirror` - Copies an existing remote image (such as a private `ghcr.io` image) into a Scaleway Container Registry namespace using a built-in pure-TypeScript registry client (no external binary, no Docker daemon), preserving the multi-arch manifest. It resolves the source digest, pushes a content-derived `ref` plus a requested-tag `stableRef`, and exposes `ref`/`stableRef`/`digest` for `Container.image`.
- `Trigger` - Container trigger lifecycle (cron, SQS, or NATS source).
- `Domain` - Container custom domain lifecycle. Set `waitForCname: true` when the stack also creates the CNAME and Scaleway should wait for DNS visibility before custom-domain creation.
- `FunctionNamespace` - Scaleway Serverless Functions namespace lifecycle under the Functions v1beta1 API.
- `Function` - Scaleway Serverless Function lifecycle. It creates/updates function metadata, bundles a local entrypoint or uploads a prebuilt ZIP through Scaleway's upload URL, deploys the function, waits for readiness, stores a source hash so unchanged deploys skip upload/deploy, and can manage custom domains and cron triggers directly.
- `FunctionCron` - Serverless Function cron lifecycle.
- `FunctionDomain` - Serverless Function custom domain lifecycle.
- `DnsZone` - Scaleway Domains and DNS zone handle. Existing apex or child zones are discovered by zone name and returned with their live `projectId`; absent child zones (`domain` plus `subdomain`) are created in the requested DNS project. If the same zone name is visible in multiple projects, pass the DNS authority project explicitly. Referenced existing zones are retained on delete, while zones created by Alchemy can be deleted if you opt into `destroy()`.
- `DnsRecord` - Scaleway Domains and DNS record-set lifecycle. Records are scoped through their `DnsZone`, including its DNS authority project, or through an explicit `project`; otherwise DNS operations use `SCW_DEFAULT_PROJECT_ID`. Records can use explicit values or infer a target from resources such as `Container`, `FlexibleIp`, `Instance`, `RegistryNamespace`, and `Bucket`. Initial creates refuse to replace an existing same-name/type record set unless `takeoverExisting: true` is set (`overwriteExisting` remains as a deprecated alias).
- `DNS.Adapter` - Shared Alchemy DNS adapter configuration for Scaleway. `Scaleway.DNS.Adapter({ zone?, project? })` returns serializable configuration for a platform resource's DNS integration; pass `zone.dnsZone` and `zone.projectId` from a `DnsZone` resource rather than the resource object itself. `Scaleway.providers()` registers the adapter and the record resources it declares.
- `RegistryNamespace` - Scaleway Container Registry namespace lifecycle with ready-to-use image prefix output.
- `Secret` - Scaleway Secret Manager secret metadata and version lifecycle. Secret values are accepted as `Redacted<string>` and are never returned in outputs. Destroying a non-retained secret permanently deletes its versions before deleting the secret container.
- `DatabaseInstance` - Scaleway Managed Database for PostgreSQL/MySQL instance lifecycle with readiness polling, project defaults, endpoint outputs, and redacted admin password input. Engine, node type, default user, password, HA mode, and volume shape changes replace the instance; name, tags, and backup schedule update in place. Defaults to `retain()` on removal and uses `alchemy:logical-id` tags for later rediscovery.
- `Bucket` - Scaleway Object Storage bucket lifecycle via the S3-compatible API. Defaults to `retain()` on removal and uses S3 `alchemy:logical-id` tags for later rediscovery. Accepts an optional `project`; when set (or defaulted from a single managed `Project` in the stack), S3 requests are signed with Scaleway's documented `ACCESS_KEY@project-id` override, so the API key needs Object Storage permissions on that project. When unset, buckets stay in the API key's preferred project as before. Changing `project` forces a replacement.
- `Vpc` - Scaleway VPC lifecycle with optional routing and custom route propagation enablement.
- `PrivateNetwork` - Scaleway Private Network lifecycle, including optional VPC binding, subnets, DHCP enablement, and default route propagation.
- `VpcAcl` - Scaleway VPC ACL lifecycle for one VPC/IP version. This resource owns the full ACL rule set for that `vpc` plus `ipVersion` and resets it to `defaultPolicy: "accept"` with no rules on delete.
- `VpcRoute` - Scaleway VPC route lifecycle with next hops expressed as a resource ID, Private Network, or VPC connector.
- `VpcConnector` - Scaleway VPC connector lifecycle for connecting two VPCs, with name and tag updates in place.
- `Instance` - Scaleway Instance lifecycle for virtual machines, with conservative replacement for image/type/volume/cloud-init identity changes and action-based power state convergence. On a clean-state create, `Instance.publicIps` refuses to move any desired public IP that is already attached to another live server; restore/import Instance state or explicitly detach/move the IP before retrying.
- `InstanceKnownHosts` - Verified SSH known_hosts material for an Instance or raw server ID. It reads the Scaleway `ssh-host-fingerprints` user-data, waits for SSH to answer, verifies the live host key handshake with the built-in SSH client scanner, and returns `knownHosts` / `knownHostsB64` for strict host-key checking.
- `SecurityGroup` - Scaleway Instance security group lifecycle. This resource owns the complete security group rule set.
- `FlexibleIp` - Scaleway Instance flexible IP reservation lifecycle, including tag, reverse DNS, and server attachment updates. Omit `serverId` to leave attachment unmanaged/preserved, set it to a server ID to attach, or set it to `null` to detach. Defaults to `retain()` on removal and uses `alchemy:logical-id` tags for later rediscovery.
- `PrivateNic` - Scaleway Instance private NIC lifecycle for attaching one Instance to one Private Network.

`Instance.cloudInit` accepts a multi-line `string` or `Redacted<string>` and writes it to Scaleway's `cloud-init` user-data key before the first boot. The script is treated as first-boot input: Alchemy stores only a SHA-256 hash in resource outputs, and changing the value replaces the Instance instead of mutating a running VM.

`Container.image` accepts plain image strings, `ContainerImage.ref`, `ContainerImageMirror.ref`, or helper-built refs such as `dockerHubImage("library/nginx", "1.27")` and `ghcrImage("owner/app", "sha-1234")`. Public Docker Hub and GHCR images are passed through unchanged. Scaleway's Serverless Containers API does not expose private external registry pull credentials; private images should be pushed to Scaleway Container Registry with `ContainerImage`, copied in with `ContainerImageMirror`, or made accessible to Scaleway by registry-side policy if your registry supports that. Set `Container.imageDigest` (for example `imageDigest: mirror.digest`) to force a redeploy when a moving tag points at new content even though the `image` string is unchanged.

`Container.timeout` is Scaleway's runtime request timeout for the deployed container, not a deployment wait budget. During create/update, the provider polls until Scaleway reports `ready` or an error/failed state and emits progress notes with the container ID, status, and elapsed wait time.

`ContainerImageMirror` needs no external tooling — it speaks the Docker/OCI Registry v2 protocol directly from TypeScript, so there is no `skopeo`/`crane` dependency and no local Docker daemon. It resolves the source digest, copies blobs and manifests into the target registry, and preserves multi-arch manifest lists. `repository` defaults to the last path segment of `source` and `tag` defaults to the source tag (or `latest` when the source is digest-pinned). Like `ContainerImage`, it pushes a content-derived `ref` such as `1.4.2-a1b2c3d4e5f6` plus a requested-tag `stableRef`, so dependent `Container` resources redeploy when the source digest changes. Pass `sourceAuth: { username, password }` for a private source registry; pushes to Scaleway registries authenticate with `SCW_SECRET_KEY` automatically, and other destinations accept an explicit `auth`. Set `allPlatforms: false` to copy only the default platform (`linux/amd64`). Mirror reconciliation emits progress notes while fetching manifests, copying blobs, pushing manifests, and tagging images. If a previous retry already pushed the content-derived manifest, reconciliation skips copying the image tree and only retags the requested stable tag. Set `timeout` (for example `"10m"` or `"10 minutes"`) to give each digest-resolution/copy operation its own abortable budget. Blobs are copied one at a time and buffered in memory with a known length; very large single layers are held in memory (chunked-streaming uploads are a future optimization).

`ContainerImage` requires a working local Docker CLI. It computes a source hash from the Docker context, Dockerfile, `buildArgs`, `target`, and `platform`, so source changes trigger a rebuild/push on the next deploy. Docker builds default to `--platform linux/amd64` because Scaleway Serverless Containers only supports amd64 images; pass `platform` only when you intentionally need a different target. The returned `ref` uses a content-derived tag such as `dev-a1b2c3d4e5f6`, while `stableRef` is also pushed with the requested tag such as `dev`. Pass `image.ref` to `Container.image` so source changes produce a changed image reference and force a container redeploy. Keep Docker contexts small and use `.dockerignore` as you would with `docker build`; the provider hash applies `.dockerignore` rules and hashes symlink metadata without following broken targets, so ignored-file changes do not create a new content tag. Use `buildArgs` for build-time frontend values such as `VITE_API_URL`; do not pass secrets as build args because Docker build arguments are not a secret mechanism. For Scaleway registries, `ContainerImage` logs in with `SCW_SECRET_KEY`; for GHCR, Docker Hub, or another external registry, pass `auth: { username, password }` when the image push needs Docker login, or omit `auth` to use an existing local Docker session.

`Function.source` accepts either a bundled entrypoint or a prebuilt ZIP. Use `{ main: "src/handler.ts" }` for Worker-style local bundling into a deterministic Node ESM ZIP, or `{ zipPath: "dist/function.zip" }` when another build pipeline already produced the artifact. The provider hashes the ZIP contents, uploads only when the hash changes, calls Scaleway's deploy endpoint, and polls the Function until `ready`. If `handler` is omitted, bundled sources default to `index.handle` and prebuilt ZIPs default to `handler.handle`.

```ts
const fn =
  yield *
  Scaleway.Function("ApiFn", {
    namespace,
    runtime: "node20",
    source: { main: "src/handler.ts" },
    environmentVariables: { APP: "api" },
    crons: ["0 * * * *"],
    domains: ["fn.example.com"],
  });
```

High-value resources that can hold data or scarce addresses default to `retain()` on stack removal: `Bucket`, `DatabaseInstance`, and `FlexibleIp`. Add `.pipe(destroy())` when you intentionally want Alchemy to delete them during stack removal. Replacement cleanup is still destructive when an identity change forces replacement, so treat replace-triggering changes such as database engine, volume, or flexible IP type changes as data/address migration operations.

For production stacks, use durable/shared Alchemy state and avoid running deploys from a clean worktree or lost local state directory. Some retained resources can be rediscovered by ownership tags, but non-unique resources such as Instances and SecurityGroups still rely on persisted state for identity. The provider blocks the most dangerous partial-recovery case by refusing to create a duplicate Instance that would move an already-attached desired public IP; it does not implicitly adopt same-name servers.

This public-IP guard is a behavioral breaking change only for clean-state callers that intentionally relied on implicit transfer of an attached public IP. Existing serialized `.alchemy` state is compatible with no migration because `Instance` props, attributes, and state shape do not change. Persisted-state updates, interrupted-create recovery, and delete-first replacements remain supported; the guard runs only when neither a persisted `serverId` nor matching `alchemy:instance-id` generation recovery identifies the Instance.

`DnsRecord.target` chooses `A` or `AAAA` for IP addresses and `CNAME` for hostnames/endpoints. Use `records` plus an explicit `type` when you need full control over MX, TXT, SRV, CAA, or other record data:

`DnsRecord` owns the complete record set for one zone/name/type. If the record set already exists outside Alchemy, initial creation fails by default to avoid replacing unmanaged DNS. Set `takeoverExisting: true` only when you intentionally want Alchemy to take over and replace that record set. Taken-over record sets are updated while the resource exists but are retained on destroy unless you also set `deleteTakenOver: true`; record sets created from scratch by `DnsRecord` are deleted normally. `overwriteExisting: true` is still accepted as a deprecated takeover alias for older stacks, but new code should use `takeoverExisting`.

### Shared DNS adapter

Alchemy beta.88 platform resources accept a serializable DNS configuration. The
Scaleway adapter is constructed as `Scaleway.DNS.Adapter({ zone?, project? })`.
It publishes hostname aliases as CNAME records and address targets as A and/or
AAAA records. It also supports bindable alias sets and explicit shared record
sets, including the adapter's retain option for records that must outlive a
resource. Adapter declarations are made during stack construction, so multiple
independent declarations can be planned concurrently.

Record lists resolve deferred record values at reconcile time and persist every
resolved `(project, zone, name, type)` group. A single list may therefore span
multiple Scaleway zones. Names are normalized to lowercase; with an explicit
zone, names without that zone suffix are interpreted as relative names (so
multi-label relative names such as `api.internal` are supported). A name that
is already fully qualified must belong to the selected zone.

Scaleway does not implement Route 53 alias records, and the adapter rejects
`route53Alias`. A CNAME at a zone apex is unsupported and fails rather than
being flattened implicitly. The adapter does not perform an unsafe cold
takeover of an existing record set; use the existing `DnsRecord` resource when
you need its explicit takeover controls. If zone discovery is ambiguous across
projects, or the requested zone/project cannot be resolved, deployment fails
instead of selecting an arbitrary authority.

If a reconcile is interrupted after one group is written, a retry fails closed
when it encounters that unowned live group. Scaleway has no ownership marker,
so the adapter cannot distinguish a partial write from a pre-existing record
without risking an unsafe overwrite or delete. Re-run only after inspecting the
record sets and restoring persisted Alchemy state; use `DnsRecord` with its
explicit takeover controls when intentional adoption is required.

DNS zones can live in a shared/default authority project while targets live in another application project. `DnsZone.project` is the preferred DNS authority project for lookup or child-zone creation, not the target application project. If the zone already exists in one other accessible project, `DnsZone` references that live zone and `DnsRecord` writes records using the zone's returned `projectId`; if multiple same-name zones are visible, pass the DNS authority project explicitly so Alchemy cannot choose the wrong zone. `Domain` remains scoped to the target container:

For apex zones such as `example.com`, register, transfer, or validate the domain in Scaleway first, then use `DnsZone` as an existing-zone reference. To create a child zone such as `dev.example.com`, pass `{ domain: "example.com", subdomain: "dev" }`.

```ts
const zone = yield * Scaleway.DnsZone("Zone", { domain: "example.com" });
const namespace = yield * Scaleway.Namespace("ApiNs", { project: "app-project-id" });
const api =
  yield * Scaleway.Container("Api", { namespace, image: "rg.fr-par.scw.cloud/app/api:latest" });

yield * Scaleway.DnsRecord("ApiDns", { zone, name: "api", target: api });
yield * Scaleway.Domain("ApiDomain", { container: api, hostname: "api.example.com" });
```

For existing child zones such as `sip.example.com`, pass the zone shape normally. If the zone already exists in your default/domain project, Alchemy references it and records are written there even if the rest of the stack uses a separate managed project:

```ts
const appProject = yield * Scaleway.Project("AppProject", { organizationId });
const sipZone = yield * Scaleway.DnsZone("SipZone", { domain: "example.com", subdomain: "sip" });
const publicIp = yield * Scaleway.FlexibleIp("SipIp", { project: appProject });

yield *
  Scaleway.DnsRecord("SipWildcard", {
    zone: sipZone,
    name: "*",
    target: publicIp,
    takeoverExisting: true,
  });
```

```ts
yield *
  Scaleway.DnsRecord("Verification", {
    zone,
    name: "_acme-challenge",
    type: "TXT",
    records: ["challenge-token"],
    ttl: 60,
  });
```

```ts
yield *
  Scaleway.Instance("DockerVm", {
    commercialType: "DEV1-S",
    image: "ubuntu_jammy",
    desiredState: "running",
    cloudInit: Redacted.make(`#!/bin/bash
set -e
apt-get update
apt-get install -y docker.io
systemctl enable docker
systemctl start docker
`),
  });
```

`Instance.securityGroup` can attach or switch to a security group by ID. Omitting it leaves the current attachment unchanged; Scaleway's Instance update API does not expose a documented raw security-group detach operation.

When deleting an `Instance`, the provider terminates the Scaleway server and deletes Block Storage volumes that were created by that Instance resource. Volumes passed with an explicit `id` are treated as externally owned and are preserved.

### VPC Caveats

Scaleway's public VPC v2 schema documents in-place subnet add/delete endpoints for existing Private Networks. The provider implements those documented endpoints for subnet drift reconciliation, but the production smoke account currently receives `501 unimplemented endpoint` from Scaleway in `fr-par`. The live smoke test omits `PrivateNetwork.subnets` until those endpoints are available.

`Vpc.routing` and `Vpc.customRoutesPropagation` map to one-way Scaleway operations. Once enabled, attempting to disable either flag fails locally instead of silently drifting.

For contributor details, see [`ARCHITECTURE.md`](./ARCHITECTURE.md).
