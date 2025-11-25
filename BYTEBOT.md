# ByteBot — automated deploy agent

This repository includes a manual workflow named "ByteBot" that can act as an automated agent to build, test, push images and optionally deploy.

Important: ByteBot will only perform optional actions when the corresponding repository secrets exist. You must add secrets in the repository settings; do not paste tokens in chat.

Required secrets and permissions (create in Settings → Secrets → Actions):
- `GHCR_PUBLICIZE_TOKEN` (optional): Personal Access Token (PAT) with `packages:write` permission. Used to mark GHCR package public.
- `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` (optional): Docker Hub credentials for pushing to Docker Hub.
- `GCP_SA_KEY` (optional): Service account JSON for Google Cloud (deploy to Cloud Run). Keep this secret.

How ByteBot runs
1. Manual trigger: Go to the Actions tab → "ByteBot — automated deploy agent" → Run workflow.
2. Steps executed:
   - `npm install` and `npm test` (failure stops the workflow).
   - Build Docker image and push to GHCR (`ghcr.io/<owner>/app-builder:latest`).
   - If `GHCR_PUBLICIZE_TOKEN` is set, the workflow will call the GitHub API to set the package visibility to `public`.
   - If `DOCKERHUB_USERNAME` is set, the workflow will push the image to Docker Hub (`<username>/app-builder:latest`).
   - If `GCP_SA_KEY` is set, the workflow will attempt to deploy the image to Google Cloud Run (region `us-central1`).

Security notes
- The workflow uses repository secrets and must be given appropriate permissions in your organization or repository settings. Only add tokens with the minimal scope required.
- Do NOT store secrets in source code or share them in chat.

If you want ByteBot to run automatically after `main` pushes, I can add an extra workflow trigger or chain it after the existing `deploy.yml` job — tell me your preferences and the provider(s) you want ByteBot to target.
