# app-builder
Da All Seeing Store

## Quickstart (Node.js scaffold)

Run locally:

```bash
npm install
npm start
```

Run tests:

```bash
npm test
```

Build Docker image locally:

```bash
docker build -t app-builder:local .
docker run -p 3000:3000 app-builder:local
```

CI: a GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and pushes a Docker image to `ghcr.io/${{ github.repository_owner }}/app-builder:latest` on push to `main`. The workflow uses the repository `GITHUB_TOKEN` for authentication.

If you want a different runtime scaffold or a full CI/CD deployment (to Docker Hub, AWS, etc.), tell me which target and I will add it.
```

## CI / Registry notes

- The workflow `.github/workflows/deploy.yml` runs `npm test` before building the Docker image and pushes the image to GitHub Container Registry (`ghcr.io/<owner>/app-builder:latest`).
- To also push to Docker Hub, set the repository secrets `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` (or `DOCKERHUB_PASSWORD`). The workflow will detect `DOCKERHUB_USERNAME` and push the image to `docker.io/<username>/app-builder:latest`.

## Publicizing GHCR package

- The workflow `.github/workflows/deploy.yml` builds and pushes the image to GitHub Container Registry at `ghcr.io/<owner>/app-builder:latest`.
- If you want the package made public automatically, create a Personal Access Token (PAT) with the `packages:write` permission (classic token) or equivalent fine-grained permissions, then add it as the repository secret `GHCR_PUBLICIZE_TOKEN`.
- When `GHCR_PUBLICIZE_TOKEN` is present the CI will dispatch the `ghcr-publicize.yml` workflow which will mark the package visibility as `public` using the REST API.

Example `curl` you can run locally (replace placeholders):

```bash
curl -X PATCH \
	-H "Authorization: token <YOUR_PAT_WITH_packages:write>" \
	-H "Accept: application/vnd.github+json" \
	https://api.github.com/orgs/<owner>/packages/container/app-builder/visibility \
	-d '{"visibility":"public"}'
```

If the repository owner is an individual account instead of an organization, replace `/orgs/<owner>/` with `/users/<owner>/` in the URL above.

## ByteBot (manual agent)

This repository includes a manual workflow named "ByteBot" (`.github/workflows/bytebot.yml`) you can run from Actions → ByteBot. ByteBot will:

- Run `npm install` and `npm test`.
- Build and push the Docker image to GHCR.
- Optionally publicize GHCR when `GHCR_PUBLICIZE_TOKEN` is set.
- Optionally push to Docker Hub when `DOCKERHUB_USERNAME`/`DOCKERHUB_TOKEN` are set.
- Optionally deploy to Google Cloud Run when `GCP_SA_KEY` is set.

To use ByteBot, add the required secrets in Settings → Secrets → Actions (see `BYTEBOT.md`).


