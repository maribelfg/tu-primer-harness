#!/bin/sh
# Hook de Claude Code (PreToolUse). Antes de que el agente lea, escriba, busque o pase por la terminal un archivo
# que suele guardar claves (.env, .pem, id_rsa…), lo para. Los de ejemplo (.env.example) sí los deja.
# Claude Code le pasa la acción en JSON por la entrada; salir con 2 la bloquea y le enseña el mensaje al agente.
entrada=$(cat | sed -E 's/\.env\.(example|sample|ejemplo)//g')
if printf '%s' "$entrada" | grep -Eq '(^|[/"[:space:]=])(\.env(\.[A-Za-z0-9_-]+)?|[^/"[:space:]]+\.pem|id_rsa[^/"[:space:]]*|id_ed25519[^/"[:space:]]*)(["[:space:]]|$)'; then
  echo "Parado por tu harness: ese archivo puede tener claves. Si de verdad hace falta, ábrelo tú." >&2
  exit 2
fi
exit 0
