#!/usr/bin/env bash
# Pull, build and reload the app under PM2. Run on the server from anywhere:
#   bash scripts/deploy.sh            # installs packages only if needed
#   bash scripts/deploy.sh --install  # always reinstall packages
#
# Staging copy (own folder, PM2 process and port; see deploy/README.md):
#   APP=aripra-staging CONFIG=ecosystem.staging.config.cjs bash scripts/deploy.sh
set -euo pipefail

cd "$(dirname "$0")/.."

# PM2 process name and config file. Defaults are production.
APP="${APP:-aripra-revamp}"
CONFIG="${CONFIG:-ecosystem.config.cjs}"

# Safety check: the config must define the process we are about to reload,
# so a staging deploy can never reload the live process (or the reverse).
if [ ! -f "$CONFIG" ]; then
  echo "✗ $CONFIG not found" >&2
  exit 1
fi
if ! grep -q "name: \"$APP\"" "$CONFIG"; then
  echo "✗ $CONFIG does not define a PM2 app named \"$APP\". Check APP and CONFIG." >&2
  exit 1
fi

# If the process already runs, it must run from this folder. Stops a plain
# `bash scripts/deploy.sh` in the staging folder from taking over production.
running_cwd=$(pm2 jlist 2>/dev/null | node -e '
  let s = ""; process.stdin.on("data", (d) => (s += d)).on("end", () => {
    try {
      const p = JSON.parse(s).find((x) => x.name === process.argv[1]);
      if (p) process.stdout.write(p.pm2_env.pm_cwd || "");
    } catch {}
  });' "$APP" || true)
if [ -n "$running_cwd" ] && [ "$running_cwd" != "$(pwd)" ]; then
  echo "✗ PM2 app \"$APP\" runs from $running_cwd, not $(pwd)." >&2
  echo "  For staging use: APP=aripra-staging CONFIG=ecosystem.staging.config.cjs bash scripts/deploy.sh" >&2
  exit 1
fi
echo "→ Deploying $APP ($CONFIG) from $(pwd)"

# small server (1 GB RAM): cap Node's memory so the build isn't killed.
# Override by setting NODE_OPTIONS yourself.
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=1536}"

echo "→ Pulling latest code"
before=$(git rev-parse HEAD)
git pull --ff-only
after=$(git rev-parse HEAD)

# Reinstall only when package.json / package-lock.json changed in this pull,
# node_modules is missing, or --install was passed.
if [ "${1:-}" = "--install" ]; then
  reason="--install flag"
elif [ ! -d node_modules ]; then
  reason="node_modules missing"
elif ! git diff --quiet "$before" "$after" -- package.json package-lock.json; then
  reason="package.json / package-lock.json changed"
else
  reason=""
fi

if [ -n "$reason" ]; then
  echo "→ Installing dependencies ($reason)"
  npm ci
else
  echo "→ Dependencies unchanged, skipping install"
fi

# Case studies (src/app/_shared/features.js): always on for staging, so testers
# can see them whatever .env.production says (user, 2026-12-14: they went
# missing on a staging deploy). Production keeps its own setting (off until
# the founders approve).
if [ "$APP" = "aripra-staging" ]; then
  export NEXT_PUBLIC_SHOW_CASE_STUDIES=true
fi
echo "→ Case studies: ${NEXT_PUBLIC_SHOW_CASE_STUDIES:-(from .env.production, off if not set)}"

echo "→ Building"
npm run build

echo "→ Reloading PM2"
if pm2 describe "$APP" > /dev/null 2>&1; then
  pm2 reload "$CONFIG" --update-env
else
  pm2 start "$CONFIG"
fi
pm2 save

echo "✓ Deployed"
