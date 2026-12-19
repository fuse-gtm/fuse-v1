# Fuse on a fresh Twenty instance

Build the server and web UI from this checkout. The two private Fuse apps install into the new workspace separately. Keep the old database offline while testing. Restoring it later requires the old encryption material, a backup, and a separate migration rehearsal.

## Check the apps locally

Run from the repository root with the Node and Yarn versions in each app's `.nvmrc` and `package.json`. Each app has its own lockfile. The build command stays local.

```sh
set -e
for app in fuse-partner-core fuse-agency-partner-program; do
  (
    cd "packages/twenty-apps/internal/$app"
    yarn install --immutable
    yarn lint
    yarn typecheck
    yarn test:unit
    yarn build
  )
done
```

## Prepare staging

1. Build the `twenty` target from `packages/twenty-docker/twenty/Dockerfile`. The **Fuse Image Build** workflow publishes a commit-specific image to GHCR. For a local Docker build, run `bash packages/twenty-docker/scripts/build-local-fuse-image.sh`. Match the image architecture to the target host.
2. Copy `.env.fuse-prod.example` in this directory to a private `.env.fuse-staging` file. Set `TWENTY_IMAGE` to the built image. For a new database, generate a fresh `ENCRYPTION_KEY` with `openssl rand -base64 32` and back it up securely. Set a random URL-safe database password. Only use trusted environment files because the scripts source them in Bash.
3. Set `FRONTEND_URL` to the base domain. With `DEFAULT_SUBDOMAIN=app`, the corresponding `SERVER_URL` and `PUBLIC_BASE_URL` are on the app subdomain. Configure TLS and DNS for the workspace subdomains.
4. Use the base Compose file plus `docker-compose.fuse.yml`. For RDS, set the database hostname, provide the RDS CA bundle at `/opt/fuse/certs/rds-combined-ca-bundle.pem`, and add `docker-compose.aws.yml` last. Set `EXTRA_COMPOSE_FILE=packages/twenty-docker/docker-compose.aws.yml` when using the deploy script with RDS.
5. Run `bash packages/twenty-docker/scripts/fuse-upstream-staging-preflight.sh` from the repository root. It checks local Docker, AWS identity, settings and app builds. After starting staging, verify `/healthz`, worker health, workspace creation and sign-in.
6. Install **Fuse Partner Core** first and **Fuse Agency Partner Program** second in the same staging workspace. Both have seed hooks. Review the example records and operator roles, which currently allow reading all records. Set `AGENCY_EVENT_SIGNING_SECRET` before sending referral events. Check profile creation, application review and referral attribution.

The **CD deploy main** workflow is manual and runs only from Fuse's main branch. Confirm the replacement instance ID, AWS credentials, image, storage, domain and host configuration before dispatching it.
