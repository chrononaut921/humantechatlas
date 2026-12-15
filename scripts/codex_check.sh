#!/usr/bin/env bash
# Independent fact + design check of one page by Codex.
# Usage: scripts/codex_check.sh <page-name> [image ...]
#   page-name: file in site/pages without .html, e.g. stop
set -euo pipefail
cd "$(dirname "$0")/.."
PAGE="site/pages/$1.html"; shift
TEXT=$(python3 - "$PAGE" <<'PY'
import re,html,sys
t=open(sys.argv[1]).read()
t=re.sub(r'<style.*?</style>|<script.*?</script>','',t,flags=re.S)
t=re.sub(r'<br>|</p>|</h\d>|</li>|</div>|</summary>|</figcaption>',"\n",t)
t=re.sub(r'<[^>]+>','',t); t=html.unescape(t)
print(re.sub(r'\n\s*\n+','\n',t))
PY
)
IMGS=(); for i in "$@"; do IMGS+=(--image "$i"); done
PROMPT="$(cat docs/codex-check-prompt.md)

=== PAGE TEXT ===
$TEXT"
codex exec --skip-git-repo-check --sandbox read-only -c tools.web_search=true "${IMGS[@]}" -- "$PROMPT"
