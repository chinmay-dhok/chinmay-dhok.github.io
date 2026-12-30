#!/usr/bin/env bash
# Reference deployment script for keyless Aegis SecBot Cloud Run backend
# Mounts Gemini API key directly from GCP Secret Manager (zero keys in Cloudflare or git).
# Run manually ONLY when you want to deploy/update the Cloud Run relay.

set -euo pipefail

export CLOUDSDK_METRICS_ENVIRONMENT="${CLOUDSDK_METRICS_ENVIRONMENT:+$CLOUDSDK_METRICS_ENVIRONMENT }datacloud.antigravity"

RUN_PROJECT="${RUN_PROJECT:?Set RUN_PROJECT (e.g. export RUN_PROJECT=my-cloudrun-project)}"
SECRET_PROJECT="${SECRET_PROJECT:?Set SECRET_PROJECT (e.g. export SECRET_PROJECT=my-secrets-project)}"
SECRET_NAME="${SECRET_NAME:-gemini-api-key}"
SERVICE_NAME="${SERVICE_NAME:-aegis-secbot-relay}"
REGION="${REGION:-us-central1}"
SA_NAME="${SA_NAME:-secbot-runner}"
SA_EMAIL="${SA_NAME}@${RUN_PROJECT}.iam.gserviceaccount.com"

SECRET_PROJECT_NUMBER="$(gcloud projects describe "${SECRET_PROJECT}" --format='value(projectNumber)' --quiet)"

echo "==> 1. Ensuring least-privilege service account: ${SA_EMAIL}"
if ! gcloud iam service-accounts describe "${SA_EMAIL}" --project="${RUN_PROJECT}" >/dev/null 2>&1; then
  gcloud iam service-accounts create "${SA_NAME}" \
    --project="${RUN_PROJECT}" \
    --display-name="Aegis SecBot Relay Runner (Secret Manager read-only)"
fi

echo "==> 2. Granting secretAccessor ONLY on ${SECRET_PROJECT}/secrets/${SECRET_NAME}"
gcloud secrets add-iam-policy-binding "${SECRET_NAME}" \
  --project="${SECRET_PROJECT}" \
  --member="serviceAccount:${SA_EMAIL}" \
  --role="roles/secretmanager.secretAccessor" >/dev/null

echo "==> 3. Deploying ${SERVICE_NAME} to Cloud Run with mounted Secret Manager version"
gcloud run deploy "${SERVICE_NAME}" \
  --project="${RUN_PROJECT}" \
  --region="${REGION}" \
  --source="." \
  --service-account="${SA_EMAIL}" \
  --allow-unauthenticated \
  --max-instances=2 \
  --min-instances=0 \
  --memory=256Mi \
  --cpu=1 \
  --set-env-vars="GCP_SECRET_PROJECT=${SECRET_PROJECT},GCP_SECRET_NAME=${SECRET_NAME}" \
  --set-secrets="GEMINI_API_KEY=projects/${SECRET_PROJECT_NUMBER}/secrets/${SECRET_NAME}:latest"

SERVICE_URL="$(gcloud run services describe "${SERVICE_NAME}" --project="${RUN_PROJECT}" --region="${REGION}" --format='value(status.url)')"
echo ""
echo "Deployed! Set SECBOT_UPSTREAM_URL=${SERVICE_URL} in Cloudflare Pages env vars."
echo "(Optional extra hardening: set SECBOT_RELAY_TOKEN in both Cloud Run and Cloudflare Pages.)"
