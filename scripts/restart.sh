#!/usr/bin/env bash
# usage: scripts/restart.sh [dev|prod]   (prod = build + next start). Serves on :3250.
cd "$(dirname "$0")/.."; . ~/.nvm/nvm.sh >/dev/null
[ -f /tmp/sk.pid ] && { kill $(cat /tmp/sk.pid) 2>/dev/null; sleep 1.5; kill -9 $(cat /tmp/sk.pid) 2>/dev/null; }
if [ "${1:-prod}" = dev ]; then (nohup node node_modules/next/dist/bin/next dev -p 3250 > /tmp/skserve.log 2>&1 & echo $! > /tmp/sk.pid)
else npm run build > /tmp/skbuild.log 2>&1 || { tail -30 /tmp/skbuild.log; exit 1; }; (nohup node node_modules/next/dist/bin/next start -p 3250 > /tmp/skserve.log 2>&1 & echo $! > /tmp/sk.pid); fi
until curl -s -o /dev/null localhost:3250/; do sleep 1; done; echo "serving ${1:-prod} on :3250"
