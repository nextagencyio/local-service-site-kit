#!/usr/bin/env bash
# Builds each sample brand, then runs mobile Lighthouse + axe against the production server. Ends re-branded as hvac.
cd "$(dirname "$0")/.."; . ~/.nvm/nvm.sh >/dev/null
for b in hvac dental law; do
  echo "=== $b"; npm run -s brand -- $b >/dev/null; scripts/restart.sh prod >/dev/null || exit 1
  S=$(node -p "require('./content/business.json').services[0].slug"); A=$(node -p "require('./content/business.json').areas[0].slug")
  mkdir -p reports
  node scripts/lighthouse.mjs / /services/$S /areas/$A 2>&1 | tee reports/lighthouse-$b.log | grep '^{'; cp reports/lighthouse.json reports/lighthouse-$b.json
  [ -n "$SKIP_AXE" ] || node scripts/axe.mjs 2>&1 | tee reports/axe-$b.txt | tail -6
done
npm run -s brand -- hvac >/dev/null
