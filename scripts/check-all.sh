#!/usr/bin/env bash
set -euo pipefail
NODE_IP="${1:-$(hostname -I | awk '{print $1}')}"
ports=(30080 30081 30082 30083 30084 30085 30086 30087 30088 30089 30090 30091 30092 30093 30094)
for p in "${ports[@]}"; do
  echo "GET http://${NODE_IP}:${p}/health"
  curl -sS "http://${NODE_IP}:${p}/health" || true
  echo
done
